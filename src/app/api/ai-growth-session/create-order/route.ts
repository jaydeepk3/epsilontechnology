import { NextResponse } from 'next/server';
import { createRazorpayOrder, getRazorpayKeyId } from '@/lib/razorpay';
import {
  SESSION_PRODUCT_NAME,
  SESSION_RECEIPT_PREFIX,
  getSessionPricingState,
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

    // Server-side dynamic ticket price (first 10 paid seats = ₹499, from 11th onward = ₹999)
    const { priceInr: activePriceInr } = await getSessionPricingState({
      bypassCache: true,
    });
    const keyId = getRazorpayKeyId();

    const receipt = `${SESSION_RECEIPT_PREFIX}${Date.now()}`;
    const order = await createRazorpayOrder({
      amountInInr: activePriceInr,
      receipt,
      notes: {
        product: SESSION_PRODUCT_NAME,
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
