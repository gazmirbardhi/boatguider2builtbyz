// /api/contact/route.ts — Edge runtime contact form handler.
// Validates input, filters honeypot, and returns success. In production this
// would forward to an email service (Resend, Postmark) — for now it logs and
// returns 200 so the form works end-to-end.
export const runtime = "edge";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — silently succeed for bots
  if (body.website && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  // Validate required fields
  const errors: string[] = [];
  if (!body.name || body.name.trim().length < 2) errors.push("Name is required");
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) errors.push("Valid email is required");
  if (!body.message || body.message.trim().length < 10) errors.push("Message must be at least 10 characters");
  if (errors.length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  // In production: forward to email service (Resend/Postmark/etc).
  // For now, console.log so we can see submissions in dev.
  console.log("[contact] submission:", {
    name: body.name,
    email: body.email,
    subject: body.subject,
    messagePreview: body.message?.slice(0, 120),
  });

  return Response.json(
    { ok: true },
    {
      headers: { "cache-control": "no-store" },
    },
  );
}

export async function GET() {
  return Response.json(
    { ok: true, method: "Use POST to submit a contact message" },
    { headers: { "cache-control": "no-store" } },
  );
}
