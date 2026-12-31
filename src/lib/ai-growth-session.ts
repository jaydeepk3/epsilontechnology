import crypto from 'crypto';
import {
  getDigitalMarketingWhatsAppApiKey,
  pushLeadToWhatsAppAccount,
  sendWhatsAppTemplateMessage,
} from '@/lib/whatsapp';

export const DEFAULT_TEMPLATE_NAME = 'session_register';
export const DEFAULT_TEMPLATE_LANG = 'gu';
export const EARLY_BIRD_PRICE_INR = 499;
export const REGULAR_PRICE_INR = 999;
export const SESSION_EVENT_URL = 'https://epsilon-technology.com/ai-growth-session/';

export function getExpectedSessionAmountInr(): number {
  const envPrice = Number(process.env.SESSION_TICKET_PRICE_INR || EARLY_BIRD_PRICE_INR);
  return envPrice === REGULAR_PRICE_INR ? REGULAR_PRICE_INR : EARLY_BIRD_PRICE_INR;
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
      const pixelId = process.env.META_PIXEL_ID || '2199840834244597';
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
