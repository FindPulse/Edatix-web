import { NextRequest, NextResponse } from "next/server";

// TODO: Replace this stub with your real integration before going live.
//   Options:
//   - Formspree:  POST to https://formspree.io/f/{FORM_ID}
//   - Resend:     Use the Resend SDK to send a notification email
//   - HubSpot:    POST to HubSpot Forms API
//   - Mailchimp:  Add to a list via Mailchimp API
//   The payload structure matches the fields in CatalogHealthForm.tsx:
//   { name, email, platforms, sku_count, biggest_blocker }

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Development logging — remove before production
    if (process.env.NODE_ENV === "development") {
      console.log("[catalog-health] new submission:", JSON.stringify(body, null, 2));
    }

    // TODO: Send notification email or push to CRM here

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
