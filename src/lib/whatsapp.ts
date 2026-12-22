/**
 * WhatsApp CRM (AutoReplyHub) Utility
 * 
 * Safely manages API keys and lead dispatching using environment variables.
 * Never hardcodes secrets in source code to prevent security alerts and credential leaks.
 */

export function getWhatsAppApiKeys(): string[] {
  const envKeys = (process.env.WHATSAPP_API_KEYS || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const keys = Array.from(
    new Set([
      process.env.WHATSAPP_API_KEY,
      process.env.WHATSAPP_API_KEY_SECONDARY,
      ...envKeys,
    ])
  ).filter(Boolean) as string[];

  return keys;
}

export function getDigitalMarketingWhatsAppApiKey(): string {
  // Never fall back to the Admin WHATSAPP_API_KEY, otherwise leads/messages go to the wrong account.
  return (
    process.env.DIGITAL_MARKETING_WHATSAPP_API_KEY ||
    process.env.WHATSAPP_API_KEY_SECONDARY ||
    ''
  ).trim();
}

export const WHATSAPP_CRM_URL =
  process.env.WHATSAPP_CRM_URL || 'https://autoreplyhub.in/api/public/leads';

export const WHATSAPP_SEND_URL =
  process.env.WHATSAPP_SEND_URL || 'https://autoreplyhub.in/api/external/send-message';

export interface WhatsAppLeadPayload {
  name: string;
  number: string;
  email?: string;
  message: string;
  source?: string;
  purchaseStatus?: string;
  notes?: string;
  tags?: string[];
}

export interface WhatsAppApiResult {
  ok: boolean;
  status: number;
  data: unknown;
  error?: string;
}

export interface WhatsAppTemplatePayload {
  to: string;
  templateName: string;
  languageCode?: string;
  components?: unknown[];
  apiKey: string;
}

/**
 * Pushes lead data to a specific AutoReplyHub WhatsApp CRM account using its API key.
 */
export async function pushLeadToWhatsAppAccount(
  payload: WhatsAppLeadPayload,
  apiKey: string
): Promise<WhatsAppApiResult> {
  if (!apiKey) {
    console.warn('[AutoReplyHub CRM] Missing API key for targeted account lead push.');
    return { ok: false, status: 0, data: null, error: 'Missing AutoReplyHub API key' };
  }

  try {
    const res = await fetch(WHATSAPP_CRM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });
    const resData = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error('[AutoReplyHub CRM] Targeted lead push failed:', res.status, resData);
      return {
        ok: false,
        status: res.status,
        data: resData,
        error: `Lead push failed with status ${res.status}`,
      };
    }
    console.log(
      '[AutoReplyHub CRM] Targeted lead posted for:',
      payload.number,
      'Status:',
      res.status,
      'Lead ID:',
      (resData as { lead?: { _id?: string; user_id?: string } })?.lead?._id || 'n/a',
      'User ID:',
      (resData as { lead?: { _id?: string; user_id?: string } })?.lead?.user_id || 'n/a'
    );
    return { ok: true, status: res.status, data: resData };
  } catch (e) {
    const message = (e as Error).message;
    console.error('[AutoReplyHub CRM] Failed to post targeted lead:', message);
    return { ok: false, status: 0, data: null, error: message };
  }
}

/**
 * Sends a pre-approved WhatsApp template message via AutoReplyHub external API.
 */
export async function sendWhatsAppTemplateMessage(
  options: WhatsAppTemplatePayload
): Promise<WhatsAppApiResult> {
  if (!options.apiKey) {
    console.warn('[AutoReplyHub Send] Missing API key for template send.');
    return { ok: false, status: 0, data: null, error: 'Missing AutoReplyHub API key' };
  }

  const templatePayload: Record<string, unknown> = {
    name: options.templateName,
    language: { code: options.languageCode || 'en_US' },
  };
  if (Array.isArray(options.components) && options.components.length > 0) {
    templatePayload.components = options.components;
  }

  try {
    const res = await fetch(WHATSAPP_SEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': options.apiKey,
      },
      body: JSON.stringify({
        to: options.to,
        type: 'template',
        template: templatePayload,
      }),
    });
    const resData = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error('[AutoReplyHub Send] Template send failed:', res.status, resData);
      return {
        ok: false,
        status: res.status,
        data: resData,
        error: `Template send failed with status ${res.status}`,
      };
    }
    console.log(
      '[AutoReplyHub Send] Template sent:',
      options.templateName,
      'to:',
      options.to,
      'Status:',
      res.status
    );
    return { ok: true, status: res.status, data: resData };
  } catch (e) {
    const message = (e as Error).message;
    console.error('[AutoReplyHub Send] Failed to send template:', message);
    return { ok: false, status: 0, data: null, error: message };
  }
}

/**
 * Pushes lead data to all configured AutoReplyHub WhatsApp CRM instances asynchronously.
 */
export async function pushLeadToWhatsAppCrm(payload: WhatsAppLeadPayload): Promise<void> {
  const keys = getWhatsAppApiKeys();
  if (keys.length === 0) {
    console.warn('[AutoReplyHub CRM] No API keys configured in environment variables.');
    return;
  }

  await Promise.allSettled(
    keys.map(async (apiKey) => {
      await pushLeadToWhatsAppAccount(payload, apiKey);
    })
  );
}
