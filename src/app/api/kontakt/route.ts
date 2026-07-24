import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const name = (body?.name as string | undefined)?.trim();
  const email = (body?.email as string | undefined)?.trim();
  const message = (body?.message as string | undefined)?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Mangler navn, e-post eller melding" },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Ugyldig e-postadresse" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const to = process.env.CONTACT_EMAIL;

  // Hvis SMTP ikke er satt opp ennå, bare logg meldingen i terminalen.
  // Slik kan du teste skjemaet lokalt før du har koblet til e-post.
  if (!host || !user || !pass || !to) {
    console.log("Ny henvendelse fra kontaktskjemaet (SMTP ikke konfigurert):", {
      name,
      email,
      message,
    });
    return NextResponse.json({ ok: true, mode: "logged-only" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: true,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `Kontaktskjema <${user}>`,
      to,
      replyTo: email,
      subject: `Ny henvendelse fra ${name}`,
      text: `Navn: ${name}\nE-post: ${email}\n\nMelding:\n${message}`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Klarte ikke sende e-post" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
