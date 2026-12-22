import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactPayloadSchema } from "@/lib/validations/contact";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";
import { SITE_CONFIG } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = await checkRateLimit("contact", ip);
  const rlHeaders = rateLimitHeaders(limit);

  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many messages sent. Please try again in a little while." },
      { status: 429, headers: rlHeaders }
    );
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const requestHost = request.headers.get("host") ?? request.nextUrl.host;
      const siteHost = new URL(SITE_CONFIG.url).host;
      if (originHost !== requestHost && originHost !== siteHost) {
        return NextResponse.json(
          { error: "Cross-origin requests are not allowed." },
          { status: 403, headers: rlHeaders }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403, headers: rlHeaders }
      );
    }
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported content type." },
      { status: 415, headers: rlHeaders }
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request body is too large." },
      { status: 413, headers: rlHeaders }
    );
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Could not read the request body." },
      { status: 400, headers: rlHeaders }
    );
  }

  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request body is too large." },
      { status: 413, headers: rlHeaders }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: rlHeaders }
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please check the form fields and try again.", fieldErrors },
      { status: 400, headers: rlHeaders }
    );
  }

  const { name, email, subject, message, website, startedAt } = parsed.data;

  // Bot signals: a filled honeypot or a form submitted faster than any human
  // could type. Pretend success so automated submissions get no feedback.
  const elapsed =
    typeof startedAt === "number" ? Date.now() - startedAt : null;
  const submittedTooFast = elapsed !== null && elapsed >= 0 && elapsed < 1500;
  if (website.trim().length > 0 || submittedTooFast) {
    return NextResponse.json({ ok: true }, { status: 200, headers: rlHeaders });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? SITE_CONFIG.links.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey) {
    console.error(
      "[contact] RESEND_API_KEY is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL to enable email delivery."
    );
    return NextResponse.json(
      {
        error:
          "The contact form isn't accepting messages right now. Please email me directly instead.",
      },
      { status: 503, headers: rlHeaders }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const subjectLine = subject
      ? oneLine(subject).slice(0, 100)
      : `Portfolio enquiry from ${oneLine(name).slice(0, 80)}`;

    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `[Portfolio] ${subjectLine}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject || "(none)"}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("[contact] Resend rejected the message", error);
      return NextResponse.json(
        { error: "The message could not be sent right now. Please try again later." },
        { status: 502, headers: rlHeaders }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200, headers: rlHeaders });
  } catch (error) {
    console.error("[contact] unexpected email error", error);
    return NextResponse.json(
      { error: "The message could not be sent right now. Please try again later." },
      { status: 502, headers: rlHeaders }
    );
  }
}
