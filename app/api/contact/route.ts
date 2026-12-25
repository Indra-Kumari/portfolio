import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);
  if (text(body.company)) return NextResponse.json({ ok: true }); // honeypot

  const name = text(body.name).replace(/[\r\n]+/g, " ");
  const email = text(body.email);
  const message = text(body.message);

  if (!name || !message || !EMAIL.test(email)) return fail("Please fill in all fields with a valid email.", 400);
  if (name.length > 100 || email.length > 200 || message.length > 5000) return fail("Your message is too long.", 400);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) return fail("The contact form is not set up yet.", 503);

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return fail("Your message could not be sent. Please try again later.", 502);
  }
  return NextResponse.json({ ok: true });
}
