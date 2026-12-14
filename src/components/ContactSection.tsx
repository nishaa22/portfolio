"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import ScrollReveal from "@/components/ScrollReveal";
import { PROFILE } from "@/data/portfolio";

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

const INQUIRY_TYPES = [
  "Full Stack MERN Developer",
  "Python Gen AI Developer",
  "Freelance Project",
] as const;

export default function ContactSection({ onNotify }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copyValue = async (text: string, field: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(`Copied ${label}: ${text}`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      onNotify(text);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSentSuccess(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      const msg = "Please fill in your name, email, and message.";
      setErrorMsg(msg);
      onNotify(msg);
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          inquiryType,
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok) {
        const msg = data.error || "Unable to send email right now.";
        setErrorMsg(msg);
        onNotify(msg);
        return;
      }

      setSentSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      onNotify(data.message || "Email sent successfully!");
    } catch {
      const msg = "Network error while sending message. Please try again.";
      setErrorMsg(msg);
      onNotify(msg);
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${inquiryType}] Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Hi Nisha,\n\n${message}\n\nBest regards,\n${name}\n${email}${phone ? `\nPhone: ${phone}` : ""}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#141B2D] bg-architect-grid-contrast py-16 text-[#F4F1EA] sm:py-20"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
              04 / Let&apos;s Collaborate
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight sm:text-4xl">
              Build something impactful together
              <span className="text-[#FF5A4E]">.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F4F1EA]/75 sm:text-base">
              Looking for a MERN Full-Stack Developer or Next.js specialist who bridges design, RESTful APIs, and scalable architecture? Reach out directly or compose a quick note.
            </p>

            <div className="mt-7 space-y-3">
              {/* Email Card */}
              <div className="flex items-center justify-between rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-4 transition hover:border-[#FF5A4E]/60">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A4E]/15 text-[#FF5A4E]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#F4F1EA]/55">
                      Email
                    </div>
                    <div className="break-all font-[family-name:var(--font-mono)] text-xs font-medium text-[#F4F1EA] sm:text-sm">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email", "Email")}
                  aria-label="Copy email"
                  className="rounded-lg border border-[#F4F1EA]/15 p-2 text-[#F4F1EA]/70 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  {copiedField === "email" ? (
                    <Check className="h-4 w-4 text-[#FF5A4E]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex items-center justify-between rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-4 transition hover:border-[#FF5A4E]/60">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A4E]/15 text-[#FF5A4E]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#F4F1EA]/55">
                      Phone
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#F4F1EA]">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone", "Phone")}
                  aria-label="Copy phone number"
                  className="rounded-lg border border-[#F4F1EA]/15 p-2 text-[#F4F1EA]/70 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-4 w-4 text-[#FF5A4E]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Location & Socials */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-3.5 text-xs font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#FF5A4E]" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-3.5 text-xs font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#FF5A4E]" />
                  GitHub (@nishaa22)
                </a>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-[#F4F1EA]/60">
                <MapPin className="h-3.5 w-3.5 text-[#FF5A4E]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Inquiry Composer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-space)] text-xl font-bold">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-xs text-[#F4F1EA]/70 sm:text-sm">
                Pick a topic and send your message straight to Nisha&apos;s inbox.
              </p>

              {/* Topic Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const selected = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setInquiryType(type);
                        setSentSuccess(false);
                        setErrorMsg(null);
                      }}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${selected
                        ? "bg-[#FF5A4E] text-[#F4F1EA]"
                        : "border border-[#F4F1EA]/15 bg-[#141B2D] text-[#F4F1EA]/75 hover:border-[#FF5A4E]/60"
                        }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#F4F1EA]/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSentSuccess(false);
                        setErrorMsg(null);
                      }}
                      placeholder="Alex Verma"
                      className="w-full rounded-xl border border-[#F4F1EA]/15 bg-[#141B2D] px-3.5 py-2.5 text-base text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 outline-none transition focus:border-[#FF5A4E] sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#F4F1EA]/75"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSentSuccess(false);
                        setErrorMsg(null);
                      }}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-[#F4F1EA]/15 bg-[#141B2D] px-3.5 py-2.5 text-base text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 outline-none transition focus:border-[#FF5A4E] sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-medium text-[#F4F1EA]/75"
                  >
                    Phone Number <span className="text-[#F4F1EA]/45">(Optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSentSuccess(false);
                      setErrorMsg(null);
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#F4F1EA]/15 bg-[#141B2D] px-3.5 py-2.5 text-base text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 outline-none transition focus:border-[#FF5A4E] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#F4F1EA]/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSentSuccess(false);
                      setErrorMsg(null);
                    }}
                    placeholder="Share role details, timeline, or project goals..."
                    className="w-full rounded-xl border border-[#F4F1EA]/15 bg-[#141B2D] px-3.5 py-2.5 text-base text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 outline-none transition focus:border-[#FF5A4E] sm:text-sm"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="animate-fade-slide flex items-start gap-2 rounded-xl border border-[#FF5A4E]/45 bg-[#FF5A4E]/12 px-3.5 py-2.5 text-xs text-[#F4F1EA]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A4E]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {sentSuccess && (
                  <div
                    role="status"
                    className="animate-fade-slide flex items-start gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-3.5 py-2.5 text-xs text-[#F4F1EA]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Your message has been delivered! Nisha will reply shortly.
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-sm font-semibold text-[#F4F1EA] transition hover:bg-[#ff4234] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F4F1EA]/20 bg-[#141B2D] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA]/85 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                  >
                    <Mail className="h-4 w-4 text-[#FF5A4E]" />
                    Or Open Email App
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#F4F1EA]/12 pt-8 text-center text-xs text-[#F4F1EA]/60 sm:mt-16 sm:flex-row sm:text-left">
          <div>
            © 2026 {PROFILE.name} · Built with Next.js, TypeScript & Tailwind CSS
          </div>
          <div className="font-[family-name:var(--font-mono)]">
            {PROFILE.location}
          </div>
        </footer>
      </ScrollReveal>
    </section>
  );
}
