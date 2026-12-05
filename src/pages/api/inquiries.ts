import type { APIRoute } from 'astro';

export const prerender = false;

type Locale = 'nl' | 'en';
type Inquiry = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  location?: unknown;
  propertyType?: unknown;
  units?: unknown;
  message?: unknown;
  locale?: unknown;
  website?: unknown;
};
type FieldName = 'name' | 'email' | 'phone' | 'location' | 'propertyType' | 'units' | 'message';

const messages = {
  nl: {
    required: 'Vul dit veld in.', email: 'Vul een geldig e-mailadres in.',
    units: 'Vul een geheel getal van 1 of hoger in.', tooLong: 'Deze invoer is te lang.',
  },
  en: {
    required: 'Please complete this field.', email: 'Enter a valid email address.',
    units: 'Enter a whole number of 1 or more.', tooLong: 'This entry is too long.',
  },
};

const typeOptions: Record<Locale, string[]> = {
  nl: ['Appartement', 'Woning', 'Meerdere woningen', 'Anders'],
  en: ['Apartment', 'House', 'Multiple properties', 'Other'],
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const text = (value: unknown): string => typeof value === 'string' ? value.trim() : '';

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ code: 'invalid_origin' }, 403);
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ code: 'invalid_content_type' }, 415);
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 12_000) return json({ code: 'payload_too_large' }, 413);

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json({ code: 'invalid_request' }, 400);
  }
  if (rawBody.length > 12_000) return json({ code: 'payload_too_large' }, 413);

  let data: Inquiry;
  try {
    data = JSON.parse(rawBody) as Inquiry;
  } catch {
    return json({ code: 'invalid_request' }, 400);
  }

  if (text(data.website)) return json({ code: 'spam' }, 400);

  const locale: Locale = data.locale === 'nl' ? 'nl' : 'en';
  const copy = messages[locale];
  const values = {
    name: text(data.name),
    email: text(data.email),
    phone: text(data.phone),
    location: text(data.location),
    propertyType: text(data.propertyType),
    units: text(data.units),
    message: text(data.message),
  };
  const limits: Record<FieldName, number> = {
    name: 120, email: 254, phone: 50, location: 180, propertyType: 60, units: 6, message: 4000,
  };
  const fieldErrors: Partial<Record<FieldName, string>> = {};

  for (const [field, value] of Object.entries(values) as [FieldName, string][]) {
    if (value.length > limits[field]) fieldErrors[field] = copy.tooLong;
  }
  if (!values.name) fieldErrors.name = copy.required;
  if (!values.email) fieldErrors.email = copy.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fieldErrors.email = copy.email;
  if (!values.location) fieldErrors.location = copy.required;
  if (!typeOptions[locale].includes(values.propertyType)) fieldErrors.propertyType = copy.required;
  if (values.units && (!/^\d+$/.test(values.units) || Number(values.units) < 1 || Number(values.units) > 100000)) {
    fieldErrors.units = copy.units;
  }

  if (Object.keys(fieldErrors).length) return json({ code: 'validation', fieldErrors }, 422);

  const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env;
  const apiKey = env?.RESEND_API_KEY;
  const recipient = env?.INQUIRY_TO_EMAIL;
  const sender = env?.INQUIRY_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    return json({ code: 'configuration' }, 503);
  }

  const subject = locale === 'nl' ? 'Nieuwe woningaanvraag via Huurbaken' : 'New property inquiry via Huurbaken';
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || '(not provided)'}`,
    `Property location: ${values.location}`,
    `Property type: ${values.propertyType}`,
    `Number of units: ${values.units || '(not provided)'}`,
    `Message: ${values.message || '(not provided)'}`,
    `Language: ${locale}`,
  ].join('\n');

  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: values.email,
        subject,
        text: body,
      }),
    });
    if (!delivery.ok) return json({ code: 'delivery_failed' }, 502);
  } catch {
    return json({ code: 'delivery_failed' }, 502);
  }

  return json({ accepted: true }, 200);
};
