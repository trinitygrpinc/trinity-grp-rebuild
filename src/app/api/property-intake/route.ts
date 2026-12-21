import { NextResponse } from "next/server";

const OPPORTUNITY_STATUSES = ["Off-Market", "On-Market", "Estate / Rehab"] as const;
const MARKET_AREAS = ["CT Area", "NC Area", "Other"] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type IntakePayload = {
  opportunityStatus?: unknown;
  marketArea?: unknown;
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  address?: unknown;
  additionalInfo?: unknown;
};

export async function POST(req: Request) {
  let payload: IntakePayload;
  try {
    payload = (await req.json()) as IntakePayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const opportunityStatus = typeof payload.opportunityStatus === "string" ? payload.opportunityStatus : "";
  const marketArea = typeof payload.marketArea === "string" ? payload.marketArea : "";
  const firstName = typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";

  if (!firstName) {
    return NextResponse.json({ error: "First name is required." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }
  if (!OPPORTUNITY_STATUSES.includes(opportunityStatus as (typeof OPPORTUNITY_STATUSES)[number])) {
    return NextResponse.json({ error: "Invalid opportunity status." }, { status: 400 });
  }
  if (!MARKET_AREAS.includes(marketArea as (typeof MARKET_AREAS)[number])) {
    return NextResponse.json({ error: "Invalid market area." }, { status: 400 });
  }

  const submission = {
    opportunityStatus,
    marketArea,
    firstName,
    lastName: typeof payload.lastName === "string" ? payload.lastName : "",
    email,
    phone: typeof payload.phone === "string" ? payload.phone : "",
    address: typeof payload.address === "string" ? payload.address : "",
    additionalInfo: typeof payload.additionalInfo === "string" ? payload.additionalInfo : "",
    submittedAt: new Date().toISOString(),
  };

  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
          to: [process.env.PROPERTY_INTAKE_TO_EMAIL || "business@trinitygrpinc.com"],
          reply_to: email,
          subject: `Property Intake — ${opportunityStatus} (${marketArea})`,
          text: [
            `Opportunity Status: ${opportunityStatus}`,
            `Market Area: ${marketArea}`,
            `Name: ${firstName} ${submission.lastName}`.trim(),
            `Email: ${email}`,
            `Phone: ${submission.phone || "—"}`,
            `Address: ${submission.address || "—"}`,
            "",
            "Additional Info:",
            submission.additionalInfo || "—",
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Email delivery failed. Please try again later." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { error: "Email delivery failed. Please try again later." },
        { status: 502 }
      );
    }
  }

  if (process.env.PROPERTY_INTAKE_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.PROPERTY_INTAKE_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Webhook delivery failed. Please try again later." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { error: "Webhook delivery failed. Please try again later." },
        { status: 502 }
      );
    }
  }

  // No delivery channel configured — confirm receipt without logging sensitive fields.
  console.log(
    `[property-intake] Received submission: status=${opportunityStatus}, area=${marketArea}, name=${firstName}`
  );

  return NextResponse.json({ ok: true });
}
