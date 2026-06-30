import { NextRequest, NextResponse } from "next/server";

// TODO: Replace this stub with your real email list integration before going live.
//   Options:
//   - Mailchimp:  Add subscriber to list via Mailchimp Marketing API
//   - Resend:     Use Resend Audiences API
//   - ConvertKit: POST to ConvertKit Forms API
//   The payload structure: { email }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!email || !email.includes("@")) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
    }

    // Development logging — remove before production
    if (process.env.NODE_ENV === "development") {
      console.log("[newsletter] new subscriber:", email);
    }

    // TODO: Add email to your list here

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
