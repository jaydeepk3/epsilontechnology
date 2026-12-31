import crypto from 'crypto';
import { getRazorpayClient } from '@/lib/razorpay';
import {
  getDigitalMarketingWhatsAppApiKey,
  pushLeadToWhatsAppAccount,
  sendWhatsAppTemplateMessage,
} from '@/lib/whatsapp';

export const DEFAULT_TEMPLATE_NAME = 'session_register';
export const DEFAULT_TEMPLATE_LANG = 'gu';
export const EARLY_BIRD_PRICE_INR = 499;
export const REGULAR_PRICE_INR = 999;
export const EARLY_BIRD_SEAT_LIMIT = 10;
export const SESSION_PRODUCT_NAME = 'AI Growth Session Junagadh (23 Jan 2027)';
export const SESSION_RECEIPT_PREFIX = 'ags_';
export const SESSION_EVENT_URL = 'https://epsilon-technology.com/ai-growth-session/';

// Safely before Razorpay checkout went live for AI Growth Session (Dec 20, 2026 UTC)
const SESSION_ORDERS_FROM_UNIX = Math.floor(Date.UTC(2026, 11, 20) / 1000);
const PRICING_CACHE_TTL_MS = 30_000;
const RAZORPAY_PAGE_SIZE = 100;
const MAX_RAZORPAY_SKIP = 2000;

let cachedPaidSeatCount: { count: number; fetchedAt: number } | null = null;
let inFlightPaidSeatCount: Promise<number> | null = null;

export function invalidateSessionPricingCache(): void {
  cachedPaidSeatCount = null;
}

export function getExpectedSessionAmountInr(): number {
  const envPrice = Number(process.env.SESSION_TICKET_PRICE_INR || EARLY_BIRD_PRICE_INR);
  return envPrice === REGULAR_PRICE_INR ? REGULAR_PRICE_INR : EARLY_BIRD_PRICE_INR;
}

export function getEarlyBirdSeatLimit(): number {
  const rawStr = String(process.env.SESSION_EARLY_BIRD_LIMIT ?? '').trim();
  if (!rawStr) return EARLY_BIRD_SEAT_LIMIT;
  const parsed = Number(rawStr);
  if (Number.isInteger(parsed) && parsed >= 0) return parsed;
  return EARLY_BIRD_SEAT_LIMIT;
}

function getExcludedOrderIds(): Set<string> {
  const raw = String(process.env.SESSION_EXCLUDE_ORDER_IDS || '');
  return new Set(
    raw
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
  );
}

function isOrderFullyRefunded(order: unknown): boolean {
  const orderObj = order as {
    payments?: {
      items?: Array<{
        status?: string;
        refund_status?: string | null;
        amount?: number;
        amount_refunded?: number;
      }>;
    };
  };
  const items = orderObj.payments?.items;
  if (!Array.isArray(items) || items.length === 0) return false;

  const isPaymentFullyRefunded = (p: {
    status?: string;
    refund_status?: string | null;
    amount?: number;
    amount_refunded?: number;
  }) =>
    p.status === 'refunded' ||
    p.refund_status === 'full' ||
    (typeof p.amount === 'number' &&
      p.amount > 0 &&
      typeof p.amount_refunded === 'number' &&
      p.amount_refunded >= p.amount);

  const hasActivePayment = items.some(
    (p) =>
      (p.status === 'captured' || p.status === 'authorized') &&
      !isPaymentFullyRefunded(p)
  );

  if (hasActivePayment) return false;
  return items.some((p) => isPaymentFullyRefunded(p));
}

function isMatchingSessionOrder(order: {
  receipt?: string;
  notes?: Record<string, string | number | null | undefined>;
}): boolean {
  const productNote = String(order.notes?.product || '').trim();
  const receipt = String(order.receipt || '').trim();
  return (
    productNote === SESSION_PRODUCT_NAME ||
    receipt.startsWith(SESSION_RECEIPT_PREFIX)
  );
}

async function fetchSessionPaidSeatCountFromRazorpay(): Promise<number> {
  const razorpay = getRazorpayClient();
  const excludedOrderIds = getExcludedOrderIds();
  let paidCount = 0;
  let excludedCount = 0;
  let refundedCount = 0;
  let skip = 0;

  while (skip <= MAX_RAZORPAY_SKIP) {
    const response = await razorpay.orders.all({
      from: SESSION_ORDERS_FROM_UNIX,
      count: RAZORPAY_PAGE_SIZE,
      skip,
      'expand[]': 'payments',
    });
    const items = Array.isArray(response?.items) ? response.items : [];

    for (const order of items) {
      if (order.status !== 'paid' || !isMatchingSessionOrder(order)) {
        continue;
      }
      if (excludedOrderIds.has(order.id)) {
        excludedCount += 1;
        continue;
      }
      if (isOrderFullyRefunded(order)) {
        refundedCount += 1;
        continue;
      }
      paidCount += 1;
    }

    if (items.length < RAZORPAY_PAGE_SIZE) {
      break;
    }
    skip += RAZORPAY_PAGE_SIZE;
  }

  console.log(
    `[AI Growth Session] Razorpay paidCount=${paidCount} (excluded=${excludedCount}, refunded=${refundedCount})`
  );

  return paidCount;
}

export async function getSessionPaidSeatCount(
  options: { bypassCache?: boolean } = {}
): Promise<number> {
  const now = Date.now();
  if (
    !options.bypassCache &&
    cachedPaidSeatCount &&
    now - cachedPaidSeatCount.fetchedAt < PRICING_CACHE_TTL_MS
  ) {
    return cachedPaidSeatCount.count;
  }

  if (!options.bypassCache && inFlightPaidSeatCount) {
    return inFlightPaidSeatCount;
  }

  const fetchPromise = fetchSessionPaidSeatCountFromRazorpay()
    .then((count) => {
      cachedPaidSeatCount = { count, fetchedAt: Date.now() };
      return count;
    })
    .catch((err) => {
      console.error(
        '[AI Growth Session] Failed to fetch paid seat count from Razorpay:',
        (err as Error)?.message || err
      );
      return cachedPaidSeatCount?.count ?? 0;
    })
    .finally(() => {
      if (inFlightPaidSeatCount === fetchPromise) {
        inFlightPaidSeatCount = null;
      }
    });

  if (!options.bypassCache) {
    inFlightPaidSeatCount = fetchPromise;
  }

  return fetchPromise;
}

export async function getSessionPricingState(
  options: { bypassCache?: boolean } = {}
): Promise<{
  priceInr: number;
  paidCount: number;
  isEarlyBird: boolean;
}> {
  const limit = getEarlyBirdSeatLimit();

  // Manual env override: if explicitly set to 999, always charge regular price
  const envPrice = Number(process.env.SESSION_TICKET_PRICE_INR || 0);
  if (envPrice === REGULAR_PRICE_INR) {
    return {
      priceInr: REGULAR_PRICE_INR,
      paidCount: limit,
      isEarlyBird: false,
    };
  }

  const paidCount = await getSessionPaidSeatCount(options);
  const priceInr = paidCount >= limit ? REGULAR_PRICE_INR : EARLY_BIRD_PRICE_INR;

  console.log(
    `[AI Growth Session] Pricing resolved: paidCount=${paidCount}, limit=${limit}, price=₹${priceInr}`
  );

  return {
    priceInr,
    paidCount,
    isEarlyBird: priceInr === EARLY_BIRD_PRICE_INR,
  };
}

export function formatSessionPhone(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

export function isParamCountMismatch(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const errObj = (data as { error?: { code?: number; message?: string } }).error;
  if (!errObj) return false;
  return (
    errObj.code === 132000 ||
    String(errObj.message || '').toLowerCase().includes('number of parameters')
  );
}

export interface ValidatedRegistrationInput {
  fullName: string;
  formattedPhone: string;
  businessName: string;
  registrationId: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  fbclid: string;
  fbp: string;
  fbc: string;
}

export function validateSessionRegistrationInput(
  body: Record<string, unknown>
):
  | { ok: true; data: ValidatedRegistrationInput }
  | { ok: false; message: string; status: number } {
  // Honeypot spam protection
  if (String(body.websiteTrap || '').trim()) {
    return { ok: false, message: 'Invalid request.', status: 400 };
  }

  const fullName = String(body.fullName || '').trim();
  const rawContact = String(body.contactNumber || '').trim();
  const businessName = String(body.businessName || '').trim();

  if (!fullName) {
    return { ok: false, message: 'કૃપા કરીને તમારું પૂરું નામ લખો.', status: 400 };
  }

  const formattedPhone = formatSessionPhone(rawContact);
  if (!formattedPhone || formattedPhone.length < 10 || formattedPhone.length > 15) {
    return {
      ok: false,
      message: 'કૃપા કરીને સાચો 10 અંકનો WhatsApp નંબર લખો.',
      status: 400,
    };
  }

  if (!businessName) {
    return { ok: false, message: 'કૃપા કરીને તમારા બિઝનેસનું નામ લખો.', status: 400 };
  }

  const registrationId =
    String(body.eventId || '').trim() || `AGS-${Date.now().toString(36).toUpperCase()}`;

  return {
    ok: true,
    data: {
      fullName: fullName.slice(0, 120),
      formattedPhone,
      businessName: businessName.slice(0, 160),
      registrationId: registrationId.slice(0, 64),
      utmSource: String(body.utm_source || '').trim().slice(0, 100),
      utmMedium: String(body.utm_medium || '').trim().slice(0, 100),
      utmCampaign: String(body.utm_campaign || '').trim().slice(0, 100),
      fbclid: String(body.fbclid || '').trim().slice(0, 200),
      fbp: String(body.fbp || '').trim().slice(0, 120),
      fbc: String(body.fbc || '').trim().slice(0, 200),
    },
  };
}

export interface DispatchSessionConfirmationParams {
  fullName: string;
  formattedPhone: string;
  businessName: string;
  registrationId: string;
  amountInr: number;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  utmSource?: string;
  utmCampaign?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  clientIp?: string | null;
  userAgent?: string | null;
}

export async function dispatchPaidSessionConfirmation(
  params: DispatchSessionConfirmationParams
): Promise<{
  leadStored: boolean;
  leadId?: string;
  leadUserId?: string;
  templateSent: boolean;
  templateError?: unknown;
}> {
  const apiKey = getDigitalMarketingWhatsAppApiKey();
  let leadStored = false;
  let leadId: string | undefined;
  let leadUserId: string | undefined;
  let templateSent = false;
  let templateError: unknown;

  const leadMessage = [
    `${params.businessName}`,
    `[AI Growth Session Registration - 23 Jan 2027, Sarovar Portico Hotel, Junagadh]`,
    `Payment Status: PAID`,
    `Amount Paid: ₹${params.amountInr}`,
    `Razorpay Payment ID: ${params.razorpayPaymentId}`,
    `Razorpay Order ID: ${params.razorpayOrderId}`,
    `Full Name: ${params.fullName}`,
    `Contact: ${params.formattedPhone}`,
    `Business: ${params.businessName}`,
    params.utmCampaign ? `Campaign: ${params.utmCampaign}` : '',
    params.utmSource ? `Source: ${params.utmSource}` : '',
    `Reg ID: ${params.registrationId}`,
  ]
    .filter(Boolean)
    .join(' | ');

  if (!apiKey) {
    console.error(
      '[AI Growth Session] Missing DIGITAL_MARKETING_WHATSAPP_API_KEY in environment.'
    );
  } else {
    // 1. Store paid registration lead ONLY in digital_marketing AutoReplyHub account
    const leadResult = await pushLeadToWhatsAppAccount(
      {
        name: params.fullName,
        number: params.formattedPhone,
        email: '',
        message: leadMessage,
        source: 'AI Growth Session (Razorpay)',
        purchaseStatus: 'paid',
        tags: ['ai-growth-session', 'paid'],
      },
      apiKey
    );

    const savedLead = (
      leadResult.data as { lead?: { _id?: string; user_id?: string } } | null
    )?.lead;
    leadStored = leadResult.ok;
    leadId = savedLead?._id;
    leadUserId = savedLead?.user_id;

    // 2. Send session_register WhatsApp template confirmation
    const templateName = (
      process.env.WORKSHOP_TEMPLATE_NAME || DEFAULT_TEMPLATE_NAME
    ).trim();
    const languageCode = (
      process.env.WORKSHOP_TEMPLATE_LANG || DEFAULT_TEMPLATE_LANG
    ).trim();

    let templateResult = await sendWhatsAppTemplateMessage({
      to: params.formattedPhone,
      templateName,
      languageCode,
      components: [
        {
          type: 'body',
          parameters: [{ type: 'text', text: params.fullName }],
        },
      ],
      apiKey,
    });

    if (!templateResult.ok && isParamCountMismatch(templateResult.data)) {
      console.warn(
        '[AI Growth Session] Template expects different parameter count; retrying without body params.'
      );
      templateResult = await sendWhatsAppTemplateMessage({
        to: params.formattedPhone,
        templateName,
        languageCode,
        apiKey,
      });
    }

    templateSent = templateResult.ok;
    if (!templateResult.ok) {
      templateError = templateResult.data || templateResult.error;
    }
  }

  // 3. Optional server-side Meta CAPI Purchase event
  const metaToken = process.env.META_CAPI_ACCESS_TOKEN || '';
  if (metaToken) {
    try {
      const pixelId = process.env.META_PIXEL_ID || '2025769145496889';
      const capiUrl = `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${metaToken}`;

      const hashedPhone = crypto
        .createHash('sha256')
        .update(params.formattedPhone)
        .digest('hex');
      const firstName = params.fullName.split(/\s+/)[0]?.toLowerCase() || '';
      const hashedFn = firstName
        ? crypto.createHash('sha256').update(firstName).digest('hex')
        : undefined;

      const userData: Record<string, unknown> = {
        ph: [hashedPhone],
        country: [crypto.createHash('sha256').update('in').digest('hex')],
      };
      if (hashedFn) userData.fn = [hashedFn];
      if (params.fbp) userData.fbp = params.fbp;
      if (params.fbc) userData.fbc = params.fbc;
      else if (params.fbclid) {
        userData.fbc = `fb.1.${Date.now()}.${params.fbclid}`;
      }
      if (params.clientIp) userData.client_ip_address = params.clientIp;
      if (params.userAgent) userData.client_user_agent = params.userAgent;

      await fetch(capiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            {
              event_name: 'Purchase',
              event_time: Math.floor(Date.now() / 1000),
              event_id: params.registrationId,
              action_source: 'website',
              event_source_url: SESSION_EVENT_URL,
              user_data: userData,
              custom_data: {
                content_name: 'AI Growth Session Ticket',
                order_id: params.razorpayOrderId,
                currency: 'INR',
                value: params.amountInr,
              },
            },
          ],
        }),
      });
    } catch (err) {
      console.error('[AI Growth Session] Meta CAPI error:', (err as Error).message);
    }
  }

  return {
    leadStored,
    leadId,
    leadUserId,
    templateSent,
    templateError,
  };
}
