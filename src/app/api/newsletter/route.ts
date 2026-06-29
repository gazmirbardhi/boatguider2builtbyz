// /api/newsletter/route.ts — Edge runtime newsletter subscription endpoint.
// Validates email, filters honeypot, returns success. In production this would
// forward to an email service (Mailchimp, ConvertKit, Buttondown, etc).
export const runtime = "edge";

interface NewsletterPayload {
  email?: string;
  source?: string;
  /** honeypot — should be empty for real users */
  company?: string;
}

export async function POST(request: Request) {
  let body: NewsletterPayload;
  try {
    body = (await request.json()) as NewsletterPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — silently succeed for bots
  if (body.company && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 422 },
    );
  }

  // In production: forward to email service.
  // For now, log so we can see subscriptions in dev.
  console.log("[newsletter] new subscriber:", {
    email: body.email,
    source: body.source ?? "unknown",
    at: new Date().toISOString(),
  });

  return Response.json(
    { ok: true, message: "Subscribed. Check your inbox to confirm." },
    { headers: { "cache-control": "no-store" } },
  );
}

export async function GET() {
  return Response.json(
    {
      ok: true,
      method: "Use POST to subscribe an email address.",
      fields: { email: "string (required)", source: "string (optional)" },
    },
    { headers: { "cache-control": "no-store" } },
  );
}
