import { NextResponse } from "next/server";
import { Resend } from "resend";

// Jednostavna validacija email formata.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    console.error("Newsletter: nedostaje RESEND_API_KEY ili RESEND_AUDIENCE_ID");
    return NextResponse.json(
      { error: "Servis trenutno nije dostupan." },
      { status: 500 },
    );
  }

  let email: unknown;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: "Neispravan zahtev." }, { status: 400 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Unesi ispravnu email adresu." },
      { status: 400 },
    );
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.contacts.create({
    email,
    audienceId,
    unsubscribed: false,
  });

  if (error) {
    console.error("Newsletter: Resend greška", error);
    return NextResponse.json(
      { error: "Prijava nije uspela. Pokušaj ponovo." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
