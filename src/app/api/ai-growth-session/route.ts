import { NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  getDigitalMarketingWhatsAppApiKey,
  pushLeadToWhatsAppAccount,
  sendWhatsAppTemplateMessage,
} from '@/lib/whatsapp';

const DEFAULT_TEMPLATE_NAME = 'epsilon_registration_success';
const DEFAULT_TEMPLATE_LANG = 'en_US';
const EARLY_BIRD_PRICE_INR = 499;
const REGULAR_PRICE_INR = 999;

function getExpectedAmountInr(): number {
  const envPrice = Number(process.env.SESSION_TICKET_PRICE_INR || EARLY_BIRD_PRICE_INR);
  return envPrice === REGULAR_PRICE_INR ? REGULAR_PRICE_INR : EARLY_BIRD_PRICE_INR;
}

function formatPhone(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

function isParamCountMismatch(data: unknown): boolean {
  if (!data || typeof data !== 'object') return false;
  const errObj = (data as { error?: { code?: number; message?: string } }).error;
  if (!errObj) return false;
  return (
    errObj.code === 132000 ||
    String(errObj.message || '').toLowerCase().includes('number of parameters')
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam protection
    if (String(body.websiteTrap || '').trim()) {
      return NextResponse.json({ status: 'error', message: 'Invalid request.' }, { status: 400 });
    }

    const fullName = String(body.fullName || '').trim();
    const rawContact = String(body.contactNumber || '').trim();
    const businessName = String(body.businessName || '').trim();

    if (!fullName) {
      return NextResponse.json(
        { status: 'error', message: 'કૃપા કરીને તમારું પૂરું નામ લખો.' },
        { status: 400 }
      );
    }

    const formattedPhone = formatPhone(rawContact);
    if (!formattedPhone || formattedPhone.length < 10 || formattedPhone.length > 15) {
      return NextResponse.json(
        { status: 'error', message: 'કૃપા કરીને સાચો 10 અંકનો WhatsApp નંબર લખો.' },
        { status: 400 }
      );
    }

    if (!businessName) {
      return NextResponse.json(
        { status: 'error', message: 'કૃપા કરીને તમારા બિઝનેસનું નામ લખો.' },
        { status: 400 }
      );
    }

    const apiKey = getDigitalMarketingWhatsAppApiKey();
    if (!apiKey) {
      console.error(
        '[AI Growth Session] Missing DIGITAL_MARKETING_WHATSAPP_API_KEY in environment.'
      );
      return NextResponse.json(
        {
          status: 'error',
          message: 'CRM configuration missing on server. Please contact us on WhatsApp.',
        },
        { status: 500 }
      );
    }

    const activePriceInr = getExpectedAmountInr();
    const registrationId =
      String(body.eventId || '').trim() ||
      `AGS-${Date.now().toString(36).toUpperCase()}`;

    const leadMessage = [
      `${businessName}`,
      `[AI Growth Session Registration - 23 Jan 2027, Sarovar Portico Hotel, Junagadh]`,
      `Ticket Tier: ₹${activePriceInr}`,
      `Full Name: ${fullName}`,
      `Contact: ${formattedPhone}`,
      `Business: ${businessName}`,
      body.utm_campaign ? `Campaign: ${String(body.utm_campaign)}` : '',
      body.utm_source ? `Source: ${String(body.utm_source)}` : '',
      `Reg ID: ${registrationId}`,
    ]
      .filter(Boolean)
      .join(' | ');

    // 1. Store lead ONLY in digital_marketing AutoReplyHub account
    const leadResult = await pushLeadToWhatsAppAccount(
      {
        name: fullName,
        number: formattedPhone,
        email: '',
        message: leadMessage,
      },
      apiKey
    );

    const savedLead = (
      leadResult.data as { lead?: { _id?: string; user_id?: string } } | null
    )?.lead;

    if (!leadResult.ok) {
      return NextResponse.json(
        {
          status: 'error',
          message:
            'Could not save your registration right now. Please try again or WhatsApp us directly.',
        },
        { status: 502 }
      );
    }

    // 2. Send epsilon_registration_success template (en_US)
    const templateName = (
      process.env.WORKSHOP_TEMPLATE_NAME || DEFAULT_TEMPLATE_NAME
    ).trim();
    const languageCode = (
      process.env.WORKSHOP_TEMPLATE_LANG || DEFAULT_TEMPLATE_LANG
    ).trim();

    let templateResult = await sendWhatsAppTemplateMessage({
      to: formattedPhone,
      templateName,
      languageCode,
      components: [
        {
          type: 'body',
          parameters: [{ type: 'text', text: fullName }],
        },
      ],
      apiKey,
    });

    if (!templateResult.ok && isParamCountMismatch(templateResult.data)) {
      console.warn(
        '[AI Growth Session] Template expects different parameter count; retrying without body params.'
      );
      templateResult = await sendWhatsAppTemplateMessage({
        to: formattedPhone,
        templateName,
        languageCode,
        apiKey,
      });
    }

    // 3. Optional server-side Meta CAPI Lead event
    const metaToken = process.env.META_CAPI_ACCESS_TOKEN || '';
    if (metaToken) {
      try {
        const pixelId = process.env.META_PIXEL_ID || '2199840834244597';
        const capiUrl = `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${metaToken}`;

        const hashedPhone = crypto.createHash('sha256').update(formattedPhone).digest('hex');
        const firstName = fullName.split(/\s+/)[0]?.toLowerCase() || '';
        const hashedFn = firstName
          ? crypto.createHash('sha256').update(firstName).digest('hex')
          : undefined;

        const xForwardedFor = request.headers.get('x-forwarded-for');
        const clientIp =
          request.headers.get('cf-connecting-ip') ||
          (xForwardedFor ? xForwardedFor.split(',')[0]?.trim() : null) ||
          request.headers.get('x-real-ip') ||
          null;

        const userData: Record<string, unknown> = {
          ph: [hashedPhone],
          country: [crypto.createHash('sha256').update('in').digest('hex')],
        };
        if (hashedFn) userData.fn = [hashedFn];
        if (body.fbp) userData.fbp = String(body.fbp);
        if (body.fbc) userData.fbc = String(body.fbc);
        else if (body.fbclid) {
          userData.fbc = `fb.1.${Date.now()}.${String(body.fbclid)}`;
        }
        if (clientIp) userData.client_ip_address = clientIp;
        const ua = request.headers.get('user-agent');
        if (ua) userData.client_user_agent = ua;

        await fetch(capiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: [
              {
                event_name: 'Lead',
                event_time: Math.floor(Date.now() / 1000),
                event_id: registrationId,
                action_source: 'website',
                event_source_url: 'https://epsilon-technology.com/ai-growth-session/',
                user_data: userData,
                custom_data: {
                  content_name: 'AI Growth Session Registration',
                  currency: 'INR',
                  value: activePriceInr,
                },
              },
            ],
          }),
        });
      } catch (err) {
        console.error('[AI Growth Session] Meta CAPI error:', (err as Error).message);
      }
    }

    return NextResponse.json(
      {
        status: 'success',
        message: 'Registration completed successfully!',
        registrationId,
        leadStored: leadResult.ok,
        leadId: savedLead?._id,
        leadUserId: savedLead?.user_id,
        templateSent: templateResult.ok,
        templateError: templateResult.ok ? undefined : templateResult.data || templateResult.error,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[AI Growth Session] Unexpected error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Something went wrong while submitting your registration. Please try again.',
      },
      { status: 500 }
    );
  }
}
