'use client';

let razorpayScriptPromise: Promise<boolean> | null = null;

export interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface RazorpayFailureResponse {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
  };
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
    escape?: boolean;
    confirm_close?: boolean;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: 'payment.failed', callback: (resp: RazorpayFailureResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => RazorpayInstance;
  }
}

/**
 * Dynamically loads Razorpay Checkout.js once as a singleton promise.
 * Mirrors AutoReplyHub frontend/src/utils/razorpayCheckout.js.
 */
export function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise((resolve) => {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
      );
      if (existing) {
        existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)), { once: true });
        existing.addEventListener(
          'error',
          () => {
            razorpayScriptPromise = null;
            resolve(false);
          },
          { once: true }
        );
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve(Boolean(window.Razorpay));
      script.onerror = () => {
        razorpayScriptPromise = null;
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }

  return razorpayScriptPromise;
}

export interface OpenRazorpayCheckoutParams {
  keyId: string;
  orderId: string;
  amount: number;
  currency?: string;
  name: string;
  description: string;
  image?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  themeColor?: string;
  onSuccess: (response: RazorpaySuccessResponse) => void | Promise<void>;
  onFailure?: (error: Error) => void;
  onDismiss?: () => void;
}

export function openRazorpayCheckout({
  keyId,
  orderId,
  amount,
  currency = 'INR',
  name,
  description,
  image,
  prefill,
  themeColor = '#EA580C',
  onSuccess,
  onFailure,
  onDismiss,
}: OpenRazorpayCheckoutParams): void {
  if (typeof window === 'undefined' || !window.Razorpay) {
    throw new Error('Razorpay Checkout is not loaded. Please check your internet connection.');
  }

  const rzp = new window.Razorpay({
    key: keyId,
    amount,
    currency,
    name,
    description,
    image,
    order_id: orderId,
    prefill: {
      name: prefill?.name || '',
      email: prefill?.email || '',
      contact: prefill?.contact || '',
    },
    theme: {
      color: themeColor,
    },
    modal: {
      escape: true,
      confirm_close: true,
      ondismiss: () => {
        if (onDismiss) onDismiss();
      },
    },
    handler: onSuccess,
  });

  rzp.on('payment.failed', (resp) => {
    const msg = resp?.error?.description || 'Payment failed or was cancelled. Please try again.';
    if (onFailure) onFailure(new Error(msg));
  });

  rzp.open();
}
