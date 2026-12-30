"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { waLink } from "@/lib/supabase";
import {
  ALLOWED_SERVICES,
  validateCompany,
  validateEmail,
  validateMessage,
  validateName,
  validatePhone,
} from "@/lib/validation";

export function ContactForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("Website Development");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const lastSubmitAt = useRef<number>(0);
  const [note, setNote] = useState<{
    text: string;
    cls: "is-ok" | "is-error" | "";
    waUrl?: string;
    waLabel?: string;
  }>({ text: "", cls: "" });

  useEffect(() => {
    const qService = searchParams.get("service");
    const qBundle = searchParams.get("bundle");
    if (qService) {
      const target = qService.trim().toLowerCase();
      const matched = ALLOWED_SERVICES.find(
        (opt) => opt.toLowerCase() === target
      );
      if (matched) setService(matched);
    }
    if (qBundle) {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Interested in the ${qBundle.trim()} package — looking to discuss scope, timeline, and estimate.`
      );
    }
  }, [searchParams]);

  const clearFieldErr = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim()) {
      setNote({
        text: "Thanks! Your inquiry is in — we'll get back to you soon.",
        cls: "is-ok",
      });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt.current < 10000) {
      setNote({
        text: "Your inquiry was just sent — please wait a few seconds before submitting again.",
        cls: "is-error",
      });
      return;
    }

    const nextErrors: Record<string, string> = {};
    const nameErr = validateName(name);
    if (nameErr) nextErrors.name = nameErr;

    const phoneRes = validatePhone(phone);
    if (phoneRes.error) nextErrors.phone = phoneRes.error;

    const emailErr = validateEmail(email);
    if (emailErr) nextErrors.email = emailErr;

    const companyErr = validateCompany(company);
    if (companyErr) nextErrors.company = companyErr;

    const msgErr = validateMessage(message);
    if (msgErr) nextErrors.message = msgErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setNote({
        text: "Please fix the highlighted fields above before sending.",
        cls: "is-error",
      });
      const firstKey = Object.keys(nextErrors)[0];
      const fieldIdMap: Record<string, string> = {
        name: "cf-name",
        phone: "cf-phone",
        email: "cf-email",
        company: "cf-company",
        message: "cf-msg",
      };
      document.getElementById(fieldIdMap[firstKey] || "")?.focus();
      return;
    }

    setErrors({});
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phoneRes.normalized;
    const cleanCompany = company.trim();
    const cleanMsg = message.trim();

    const waText =
      `Hi KnownLabs! I'm ${cleanName}` +
      (cleanCompany ? ` from ${cleanCompany}` : "") +
      ` (Phone: ${cleanPhone}` +
      (cleanEmail ? `, Email: ${cleanEmail}` : "") +
      `). I'm interested in: ${service}` +
      (budget ? ` | Budget: ${budget}` : "") +
      (timeline ? ` | Timeline: ${timeline}` : "") +
      `. ${cleanMsg}`;
    const directWaUrl = waLink(waText);

    setSending(true);
    setNote({ text: "", cls: "" });

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone,
          email: cleanEmail,
          company: cleanCompany,
          service,
          budget,
          timeline,
          message: cleanMsg,
          honeypot,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data?.ok) {
        if (data?.fields && typeof data.fields === "object") {
          setErrors(data.fields);
          setNote({
            text: "Please fix the highlighted fields above before sending.",
            cls: "is-error",
          });
          return;
        }
        throw new Error(data?.error || "Submission failed");
      }

      lastSubmitAt.current = Date.now();
      setNote({
        text: `Thanks ${cleanName.split(" ")[0]}! Your inquiry is in — we'll reach out on ${cleanPhone} within 24 hrs. `,
        cls: "is-ok",
        waUrl: directWaUrl,
        waLabel: "Need an urgent reply? Ping on WhatsApp →",
      });
      setName("");
      setPhone("");
      setEmail("");
      setCompany("");
      setBudget("");
      setTimeline("");
      setMessage("");
    } catch (err) {
      console.warn("inquiry submission failed:", err);
      setNote({
        text: "Could not submit right now — ",
        cls: "is-error",
        waUrl: directWaUrl,
        waLabel: "send your inquiry via WhatsApp instead",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      className="ccard-form"
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h3>Send an inquiry</h3>
      <p>
        Two minutes — share your number &amp; project brief for a clear,
        itemised quote.
      </p>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="cf-hp">Website</label>
        <input
          id="cf-hp"
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="f-row">
        <div className="field">
          <label htmlFor="cf-name">
            Full name <span className="req">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Aarav Sharma"
            aria-invalid={Boolean(errors.name)}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldErr("name");
            }}
            required
          />
          {errors.name ? <div className="field-err">{errors.name}</div> : null}
        </div>

        <div className="field">
          <label htmlFor="cf-phone">
            Phone / WhatsApp number <span className="req">*</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearFieldErr("phone");
            }}
            required
          />
          {errors.phone ? (
            <div className="field-err">{errors.phone}</div>
          ) : null}
        </div>
      </div>

      <div className="f-row">
        <div className="field">
          <label htmlFor="cf-email">Email address (optional)</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@yourcompany.com"
            aria-invalid={Boolean(errors.email)}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldErr("email");
            }}
          />
          {errors.email ? (
            <div className="field-err">{errors.email}</div>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="cf-company">Brand or website (optional)</label>
          <input
            id="cf-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Clinic / mybrand.in"
            aria-invalid={Boolean(errors.company)}
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              clearFieldErr("company");
            }}
          />
          {errors.company ? (
            <div className="field-err">{errors.company}</div>
          ) : null}
        </div>
      </div>

      <div className="f-row">
        <div className="field">
          <label htmlFor="cf-service">
            What do you need? <span className="req">*</span>
          </label>
          <select
            id="cf-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {ALLOWED_SERVICES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="cf-budget">Estimated budget (optional)</label>
          <select
            id="cf-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Prefer to discuss</option>
            <option value="Under ₹25,000">Under ₹25,000</option>
            <option value="₹25,000 – ₹60,000">₹25,000 – ₹60,000</option>
            <option value="₹60,000 – ₹1,50,000">₹60,000 – ₹1,50,000</option>
            <option value="₹1,50,000+ / Monthly Retainer">
              ₹1,50,000+ / Monthly Retainer
            </option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-timeline">Target timeline (optional)</label>
        <select
          id="cf-timeline"
          name="timeline"
          value={timeline}
          onChange={(e) => setTimeline(e.target.value)}
        >
          <option value="">Flexible</option>
          <option value="ASAP (1–2 weeks)">ASAP (1–2 weeks)</option>
          <option value="Within 1 month">Within 1 month</option>
          <option value="1–3 months">1–3 months</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="cf-msg">
          Project details <span className="req">*</span>
        </label>
        <textarea
          id="cf-msg"
          name="message"
          placeholder="Tell us about your business, pages or features needed, and timeline (min 15 characters)."
          aria-invalid={Boolean(errors.message)}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldErr("message");
          }}
          required
        />
        {errors.message ? (
          <div className="field-err">{errors.message}</div>
        ) : null}
      </div>

      <button
        className="btn btn-amber"
        type="submit"
        disabled={sending}
        style={{ width: "100%", justifyContent: "center" }}
      >
        {sending ? (
          "Sending…"
        ) : (
          <>
            Send inquiry{" "}
            <span className="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                <path d="m21.854 2.147-10.94 10.939" />
              </svg>
            </span>
          </>
        )}
      </button>
      <p className="form-privacy">
        By submitting, you agree to our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
        <Link href="/terms">Terms</Link>.
      </p>
      <p
        id="form-note"
        className={`form-note${note.cls ? " " + note.cls : ""}`}
        aria-live="polite"
      >
        {note.text}
        {note.waUrl && note.waLabel ? (
          <a href={note.waUrl} target="_blank" rel="noopener noreferrer">
            {note.waLabel}
          </a>
        ) : null}
      </p>
    </form>
  );
}
