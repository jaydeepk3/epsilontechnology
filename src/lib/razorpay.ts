import crypto from 'crypto';
import Razorpay from 'razorpay';

export function getRazorpayKeyId(): string {
  return (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '').trim();
}

export function getRazorpayKeySecret(): string {
  return (process.env.RAZORPAY_KEY_SECRET || '').trim();
}

export function assertRazorpayConfigured(): { keyId: string; keySecret: string } {
  const keyId = getRazorpayKeyId();
  const keySecret = getRazorpayKeySecret();
  if (!keyId || !keySecret) {
    throw new Error(
      'RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET environment variables must be configured'
    );
  }
  return { keyId, keySecret };
}

export function getRazorpayClient(): Razorpay {
  const { keyId, keySecret } = assertRazorpayConfigured();
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export interface CreateRazorpayOrderOptions {
  amountInInr: number;
  receipt: string;
  notes?: Record<string, string>;
}

/**
 * Create a Razorpay order. Amount is accepted in INR and converted to paise.
 * Mirrors AutoReplyHub backend/services/razorpay_service.js.
 */
export async function createRazorpayOrder({
  amountInInr,
  receipt,
  notes = {},
}: CreateRazorpayOrderOptions) {
  const paise = Math.round(Number(amountInInr) * 100);
  if (!Number.isFinite(paise) || paise < 100) {
    throw new Error('Minimum payment amount is ₹1');
  }

  const razorpay = getRazorpayClient();
  return razorpay.orders.create({
    amount: paise,
    currency: 'INR',
    receipt: String(receipt).slice(0, 40),
    notes,
  });
}

/**
 * Verify Razorpay checkout payment signature using timing-safe HMAC-SHA256.
 * Mirrors AutoReplyHub backend/services/razorpay_service.js.
 */
export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  if (!orderId || !paymentId || !signature) return false;
  const secret = getRazorpayKeySecret();
  if (!secret) {
    throw new Error('RAZORPAY_KEY_SECRET environment variable must be configured');
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
