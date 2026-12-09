import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { pushLeadToWhatsAppCrm } from '@/lib/whatsapp';

const WORTAL_WEBHOOK_URL = process.env.WORTAL_WEBHOOK_URL || '';

function formatPhone(phone: string, countryCode?: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10 && (!countryCode || countryCode === '+91')) {
    return `91${digits}`;
  }
  const codeDigits = (countryCode || '').replace(/\D/g, '');
  if (codeDigits && !digits.startsWith(codeDigits)) {
    return `${codeDigits}${digits}`;
  }
  return digits;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam protection
    if (body.companyWebsiteTrap) {
      return NextResponse.json({ status: 'ok' }, { status: 200 });
    }

    const {
      name,
      businessName,
      email,
      whatsappNumber,
      countryCode,
      website,
      country,
      businessType,
      primaryGoal,
      challenges,
      budget,
      recommendedSolution,
      consent,
      eventId,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      fbp,
      fbc,
      fbclid,
    } = body;

    if (!name || !email || !whatsappNumber || !consent) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Name, email, WhatsApp number, and consent are required.',
        },
        { status: 400 }
      );
    }

    const formattedPhone = formatPhone(whatsappNumber, countryCode);
    const challengeList = Array.isArray(challenges) ? challenges.join(', ') : '';
    const leadId =
      eventId || `ga_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    const remarks = [
      `[GROWTH ASSESSMENT LEAD]`,
      `Business Type: ${businessType || 'N/A'}`,
      `Primary Goal: ${primaryGoal || 'N/A'}`,
      challengeList ? `Challenges: ${challengeList}` : '',
      `Budget: ${budget || 'Not specified'}`,
      `Recommended Solution: ${recommendedSolution || 'N/A'}`,
      `Business Name: ${businessName || 'N/A'}`,
      `Country: ${country || 'N/A'}`,
      website ? `Website: ${website}` : '',
      utm_campaign ? `Campaign: ${utm_campaign}` : '',
      `Lead ID: ${leadId}`,
    ]
      .filter(Boolean)
      .join(' | ');

    // 1. Wortal CRM Webhook
    const wortalPromise = (async () => {
      if (!WORTAL_WEBHOOK_URL) return;
      try {
        await fetch(WORTAL_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: formattedPhone,
            display_name: businessName ? `${name.trim()} (${businessName.trim()})` : name.trim(),
            country: country || '',
            product: recommendedSolution || primaryGoal || 'Growth Assessment',
            amount: 0,
            website: website || '',
            desc: remarks,
            remark: remarks,
            received_from: 'Business Growth Assessment Funnel',
          }),
        });
      } catch (err) {
        console.error('[Growth Assessment] Wortal CRM error:', (err as Error).message);
      }
    })();

    // 2. AutoReplyHub WhatsApp CRM
    const whatsappPromise = pushLeadToWhatsAppCrm({
      name: businessName ? `${name.trim()} - ${businessName.trim()}` : name.trim(),
      number: formattedPhone,
      email: email.trim(),
      message: remarks,
    });

    // 3. Server-Side Meta CAPI Lead Event
    const metaPromise = (async () => {
      const ACCESS_TOKEN = process.env.META_CAPI_ACCESS_TOKEN || '';
      if (!ACCESS_TOKEN) return;
      try {
        const FB_PIXEL_ID = process.env.META_PIXEL_ID || '2199840834244597';
        const capiUrl = `https://graph.facebook.com/v19.0/${FB_PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

        const hashedEmail = crypto
          .createHash('sha256')
          .update(email.trim().toLowerCase())
          .digest('hex');
        const hashedPhone = formattedPhone
          ? crypto.createHash('sha256').update(formattedPhone).digest('hex')
          : undefined;
        const hashedFn = crypto
          .createHash('sha256')
          .update(name.trim().split(/\s+/)[0].toLowerCase())
          .digest('hex');

        const xForwardedFor = request.headers.get('x-forwarded-for');
        const clientIp =
          request.headers.get('cf-connecting-ip') ||
          (xForwardedFor ? xForwardedFor.split(',')[0]?.trim() : null) ||
          request.headers.get('x-real-ip') ||
          null;

        const userData: Record<string, unknown> = {
          em: [hashedEmail],
          fn: [hashedFn],
        };
        if (hashedPhone) userData.ph = [hashedPhone];
        if (fbp) userData.fbp = fbp;
        if (fbc) userData.fbc = fbc;
        else if (fbclid) userData.fbc = `fb.1.${Date.now()}.${fbclid}`;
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
                event_id: leadId,
                action_source: 'website',
                event_source_url: 'https://epsilon-technology.com/growth-assessment/',
                user_data: userData,
                custom_data: {
                  content_name: 'Business Growth Assessment',
                  lead_type: recommendedSolution || 'Growth Assessment',
                  utm_source: utm_source || '',
                  utm_medium: utm_medium || '',
                  utm_campaign: utm_campaign || '',
                  utm_content: utm_content || '',
                },
              },
            ],
          }),
        });
      } catch (err) {
        console.error('[Growth Assessment] Meta CAPI error:', (err as Error).message);
      }
    })();

    await Promise.allSettled([wortalPromise, whatsappPromise, metaPromise]);

    return NextResponse.json({ status: 'ok', leadId }, { status: 200 });
  } catch (error) {
    console.error('[Growth Assessment] Unexpected error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Unable to submit your assessment. Please try again.' },
      { status: 500 }
    );
  }
}
