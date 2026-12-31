import { NextResponse } from 'next/server';
import { getRazorpayClient, verifyRazorpaySignature } from '@/lib/razorpay';
import {
  dispatchPaidSessionConfirmation,
  formatSessionPhone,
  getExpectedSessionAmountInr,
  invalidateSessionPricingCache,
} from '@/lib/ai-growth-session';

interface VerifiedOrderResult {
  registrationId: string;
  fullName: string;
  contactNumber: string;
  businessName: string;
  amountInr: number;
  orderId: string;
  paymentId: string;
  leadStored: boolean;
  templateSent: boolean;
  templateError?: unknown;
}

// Guard against accidental duplicate or concurrent /verify calls for the same order
const processedOrders = new Map<string, VerifiedOrderResult>();
const inFlightOrders = new Map<string, Promise<VerifiedOrderResult>>();
const MAX_CACHE_ENTRIES = 500;

function cacheResult(orderId: string, result: VerifiedOrderResult) {
  if (processedOrders.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = processedOrders.keys().next().value;
    if (oldestKey) processedOrders.delete(oldestKey);
  }
  processedOrders.set(orderId, result);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

    const razorpayOrderId = String(body.razorpay_order_id || '').trim();
    const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();
    const razorpaySignature = String(body.razorpay_signature || '').trim();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { status: 'error', message: 'Missing Razorpay payment verification details.' },
        { status: 400 }
      );
    }

    // 1. Verify HMAC-SHA256 payment signature (timing-safe)
    const isValid = verifyRazorpaySignature({
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
    });

    if (!isValid) {
      console.error('[AI Growth Session] Invalid Razorpay signature for order:', razorpayOrderId);
      return NextResponse.json(
        { status: 'error', message: 'Payment signature verification failed.' },
        { status: 400 }
      );
    }

    // Idempotent return if this order was already processed or is currently being processed
    const existing = processedOrders.get(razorpayOrderId);
    if (existing) {
      return NextResponse.json(
        {
          status: 'success',
          alreadyProcessed: true,
          message: 'Payment verified and seat confirmed!',
          ...existing,
        },
        { status: 200 }
      );
    }

    const inFlight = inFlightOrders.get(razorpayOrderId);
    if (inFlight) {
      const result = await inFlight;
      return NextResponse.json(
        {
          status: 'success',
          alreadyProcessed: true,
          message: 'Payment verified and seat confirmed!',
          ...result,
        },
        { status: 200 }
      );
    }

    // 2. Fetch authoritative order & payment details from Razorpay
    const razorpay = getRazorpayClient();
    const [order, payment] = await Promise.all([
      razorpay.orders.fetch(razorpayOrderId),
      razorpay.payments.fetch(razorpayPaymentId),
    ]);

    if (payment.order_id !== razorpayOrderId) {
      return NextResponse.json(
        { status: 'error', message: 'Payment does not match this order.' },
        { status: 400 }
      );
    }

    if (payment.status !== 'captured' && payment.status !== 'authorized') {
      return NextResponse.json(
        { status: 'error', message: `Payment is not completed (status: ${payment.status}).` },
        { status: 400 }
      );
    }

    const expectedPaise = Number(order.amount);
    if (
      !Number.isFinite(expectedPaise) ||
      expectedPaise <= 0 ||
      Number(payment.amount) !== expectedPaise ||
      String(payment.currency || order.currency).toUpperCase() !== 'INR'
    ) {
      console.error('[AI Growth Session] Amount/currency mismatch:', {
        orderId: razorpayOrderId,
        orderAmount: order.amount,
        paymentAmount: payment.amount,
        currency: payment.currency,
      });
      return NextResponse.json(
        { status: 'error', message: 'Payment amount mismatch detected.' },
        { status: 400 }
      );
    }

    const notes = (order.notes || {}) as Record<string, unknown>;
    const amountInr = Math.round(expectedPaise / 100) || getExpectedSessionAmountInr();
    const registrationId = String(
      notes.registration_id || body.eventId || `AGS-${Date.now().toString(36).toUpperCase()}`
    ).trim();
    const fullName = String(notes.full_name || body.fullName || 'Guest').trim();
    const formattedPhone = formatSessionPhone(
      String(notes.contact_number || body.contactNumber || payment.contact || '')
    );
    const businessName = String(notes.business_name || body.businessName || '').trim();
    const utmSource = String(notes.utm_source || body.utm_source || '').trim();
    const utmCampaign = String(notes.utm_campaign || body.utm_campaign || '').trim();

    const xForwardedFor = request.headers.get('x-forwarded-for');
    const clientIp =
      request.headers.get('cf-connecting-ip') ||
      (xForwardedFor ? xForwardedFor.split(',')[0]?.trim() : null) ||
      request.headers.get('x-real-ip') ||
      null;

    // Immediately refresh cached seat count so the next visitor sees updated pricing
    invalidateSessionPricingCache();

    // 3. Push paid registration to AutoReplyHub, send WhatsApp confirmation template & fire Meta CAPI Purchase
    const dispatchPromise = (async (): Promise<VerifiedOrderResult> => {
      const dispatch = await dispatchPaidSessionConfirmation({
        fullName,
        formattedPhone,
        businessName,
        registrationId,
        amountInr,
        razorpayOrderId,
        razorpayPaymentId,
        utmSource,
        utmCampaign,
        fbclid: String(body.fbclid || '').trim(),
        fbp: String(body.fbp || '').trim(),
        fbc: String(body.fbc || '').trim(),
        clientIp,
        userAgent: request.headers.get('user-agent'),
      });

      const verified: VerifiedOrderResult = {
        registrationId,
        fullName,
        contactNumber:
          formattedPhone.length === 12 && formattedPhone.startsWith('91')
            ? formattedPhone.slice(2)
            : formattedPhone,
        businessName,
        amountInr,
        orderId: razorpayOrderId,
        paymentId: razorpayPaymentId,
        leadStored: dispatch.leadStored,
        templateSent: dispatch.templateSent,
        templateError: dispatch.templateError,
      };
      cacheResult(razorpayOrderId, verified);
      return verified;
    })();

    inFlightOrders.set(razorpayOrderId, dispatchPromise);
    let verifiedResult: VerifiedOrderResult;
    try {
      verifiedResult = await dispatchPromise;
    } finally {
      inFlightOrders.delete(razorpayOrderId);
    }

    // Payment is already verified and successful — always return success so user gets their pass
    return NextResponse.json(
      {
        status: 'success',
        message: 'Payment verified and seat confirmed!',
        ...verifiedResult,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[AI Growth Session] /verify-payment error:', err);
    return NextResponse.json(
      {
        status: 'error',
        message:
          'Could not verify payment right now. If money was deducted, please WhatsApp us with your payment screenshot.',
      },
      { status: 500 }
    );
  }
}
