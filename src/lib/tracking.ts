import { trackMetaCapiEvent } from '@/lib/meta-capi';

export type ConversionEventName =
  | 'solution_page_view'
  | 'pricing_page_view'
  | 'plan_selected'
  | 'whatsapp_click'
  | 'contact_form_submit'
  | 'growth_assessment_start'
  | 'growth_assessment_complete'
  | 'autoreplyhub_outbound_click'
  | 'whitelabel_enquiry'
  | 'demo_request';

const firedOnceEvents = new Set<string>();

export function trackConversionEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean | undefined> = {},
  options?: { oncePerSessionKey?: string; skipMeta?: boolean }
) {
  if (typeof window === 'undefined') return;

  if (options?.oncePerSessionKey) {
    if (firedOnceEvents.has(options.oncePerSessionKey)) return;
    firedOnceEvents.add(options.oncePerSessionKey);
  }

  // 1. GA4 / gtag
  if ((window as any).gtag) {
    (window as any).gtag('event', eventName, params);
  }

  // 2. GTM dataLayer
  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push({
    event: eventName,
    ...params,
  });

  if (options?.skipMeta) return;

  // 3. Meta Pixel / CAPI mapping for high-intent events
  if (
    eventName === 'contact_form_submit' ||
    eventName === 'growth_assessment_complete' ||
    eventName === 'whitelabel_enquiry' ||
    eventName === 'demo_request'
  ) {
    trackMetaCapiEvent({
      eventName: 'Lead',
      customData: {
        content_name: eventName,
        ...params,
      },
    });
  } else if (eventName === 'plan_selected') {
    trackMetaCapiEvent({
      eventName: 'InitiateCheckout',
      customData: {
        content_name: String(params.plan_name || 'Marketing Plan'),
        currency: 'INR',
        value: Number(params.value || 0),
        ...params,
      },
    });
  } else if (eventName === 'solution_page_view' || eventName === 'pricing_page_view') {
    if ((window as any).fbq) {
      (window as any).fbq('track', 'ViewContent', {
        content_name: String(params.page_name || eventName),
        ...params,
      });
    }
  }
}
