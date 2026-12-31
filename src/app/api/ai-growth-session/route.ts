import { NextResponse } from 'next/server';

/**
 * Direct unpaid registrations are disabled now that Razorpay payment is required.
 * Use:
 *   1. POST /api/ai-growth-session/create-order/
 *   2. POST /api/ai-growth-session/verify-payment/
 */
export async function POST() {
  return NextResponse.json(
    {
      status: 'error',
      message: 'Payment is required to reserve a seat. Please complete Razorpay checkout.',
    },
    { status: 402 }
  );
}
