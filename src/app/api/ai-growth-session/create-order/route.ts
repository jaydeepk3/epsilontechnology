import { NextResponse } from 'next/server';
import { createRazorpayOrder, getRazorpayKeyId } from '@/lib/razorpay';
import {
  getExpectedSessionAmountInr,
  validateSessionRegistrationInput,
} from '@/lib/ai-growth-session';

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const validation = validateSessionRegistrationInput(body);

    if (!validation.ok) {
      return NextResponse.json(
        { status: 'error', message: validation.message },
        { status: validation.status }
      );
    }

    const { fullName, formattedPhone, businessName, registrationId, utmSource, utmCampaign } =
      validation.data;

    // Server-side ticket price only — never trust client-supplied amount
    const activePriceInr = getExpectedSessionAmountInr();
    const keyId = getRazorpayKeyId();

    const receipt = `ags_${Date.now()}`;
    const order = await createRazorpayOrder({
      amountInInr: activePriceInr,
      receipt,
      notes: {
        product: 'AI Growth Session Junagadh (23 Jan 2027)',
        registration_id: registrationId,
        full_name: fullName,
        contact_number: formattedPhone,
        business_name: businessName,
        amount_inr: String(activePriceInr),
        utm_source: utmSource,
        utm_campaign: utmCampaign,
      },
    });

    return NextResponse.json(
      {
        status: 'success',
        key_id: keyId,
        registrationId,
        amountInr: activePriceInr,
        order: {
          id: order.id,
          amount: order.amount,
          currency: order.currency,
          receipt: order.receipt,
        },
        prefill: {
          name: fullName,
          contact: formattedPhone.length === 12 && formattedPhone.startsWith('91')
            ? formattedPhone.slice(2)
            : formattedPhone,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    const message = (err as { error?: { description?: string }; message?: string })?.error
      ?.description || (err as Error)?.message || 'Failed to create Razorpay order.';
    console.error('[AI Growth Session] /create-order error:', message);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Could not initialize payment right now. Please try again or WhatsApp us.',
      },
      { status: 500 }
    );
  }
}
