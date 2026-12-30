import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";
import {
  ALLOWED_SERVICES,
  validateCompany,
  validateEmail,
  validateMessage,
  validateName,
  validatePhone,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silent honeypot success for automated bots
    if (body?.honeypot && String(body.honeypot).trim()) {
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
    }

    const name = String(body?.name || "").trim();
    const phoneRaw = String(body?.phone || "").trim();
    const emailRaw = String(body?.email || "").trim();
    const company = String(body?.company || "").trim();
    const budget = String(body?.budget || "").trim();
    const timeline = String(body?.timeline || "").trim();
    const service = String(body?.service || "Website Development").trim();
    const message = String(body?.message || "").trim();

    const errors: Record<string, string> = {};
    const nameErr = validateName(name);
    if (nameErr) errors.name = nameErr;

    const phoneRes = validatePhone(phoneRaw);
    if (phoneRes.error) errors.phone = phoneRes.error;

    const emailErr = validateEmail(emailRaw);
    if (emailErr) errors.email = emailErr;

    const companyErr = validateCompany(company);
    if (companyErr) errors.company = companyErr;

    const msgErr = validateMessage(message);
    if (msgErr) errors.message = msgErr;

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed", fields: errors },
        { status: 400 }
      );
    }

    const safeService = (ALLOWED_SERVICES as readonly string[]).includes(service)
      ? service
      : "Something else";

    const meta: string[] = [];
    if (company) meta.push(`Brand: ${company}`);
    if (budget) meta.push(`Budget: ${budget}`);
    if (timeline) meta.push(`Timeline: ${timeline}`);
    const fullMessage = meta.length
      ? `${meta.join(" | ")}\n\n${message}`
      : message;

    const sb = createSupabaseServerClient();
    const { error } = await sb.from("inquiries").insert([
      {
        name,
        email: emailRaw ? emailRaw.toLowerCase() : null,
        phone: phoneRes.normalized,
        service: safeService,
        message: fullMessage,
        status: "new",
      },
    ]);

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, phone: phoneRes.normalized },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
