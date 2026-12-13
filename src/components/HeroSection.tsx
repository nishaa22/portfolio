"use client";

import React, { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import {
  PROFILE,
  ROLE_FOCUSES,
} from "@/data/portfolio";

interface HeroSectionProps {
  onNotify: (message: string) => void;
  onOpenResume: () => void;
}

export default function HeroSection({
  onNotify,
  onOpenResume,
}: HeroSectionProps) {
  const [activeFocusId, setActiveFocusId] = useState(ROLE_FOCUSES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [consoleTab, setConsoleTab] = useState<"code" | "metrics">("code");

  const activeFocus =
    ROLE_FOCUSES.find((item) => item.id === activeFocusId) ?? ROLE_FOCUSES[0];

  const handleCopy = async (value: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`Copied ${label}: ${value}`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(`Copy failed — ${value}`);
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-architect-grid"
    >
      {/* Subtle radial Coral ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#FF5A4E]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Availability + Location Badge */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A4E]/35 bg-[#FF5A4E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#FF5A4E]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FF5A4E]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5A4E]" />
                </span>
                Available for Full-Stack & Frontend Roles
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[#FF5A4E]" />
                {PROFILE.location}
              </span>
            </div>

            {/* Name & Title */}
            <p className="mb-2 font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.2em] text-[#FF5A4E]">
              {PROFILE.title}
            </p>
            <h1 className="font-[family-name:var(--font-space)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            {/* Interactive Role Focus Switcher */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                Interactive Focus — Click to switch perspective
              </p>
              <div className="flex flex-wrap gap-2">
                {ROLE_FOCUSES.map((focus) => {
                  const active = focus.id === activeFocusId;
                  return (
                    <button
                      key={focus.id}
                      type="button"
                      onClick={() => {
                        setActiveFocusId(focus.id);
                        setConsoleTab("code");
                      }}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? "bg-[#141B2D] text-[#F4F1EA] shadow-sm ring-2 ring-[#FF5A4E]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[#FF5A4E]/60 hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {focus.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Focus Headline + Summary */}
            <div
              key={activeFocus.id}
              className="animate-fade-slide mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 p-5 backdrop-blur-sm"
            >
              <h2 className="font-[family-name:var(--font-space)] text-xl font-semibold leading-snug sm:text-2xl">
                {activeFocus.headline}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {activeFocus.subtext}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeFocus.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5A4E]/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#FF5A4E]"
                  >
                    <Sparkles className="h-3 w-3" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs & Social Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A4E] px-5 py-3 text-sm font-semibold text-[#F4F1EA] shadow-sm transition hover:bg-[#ff4234] active:scale-[0.98]"
              >
                Explore 5 Live Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
              >
                <FileText className="h-4 w-4" />
                Interactive CV
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email", "Email")}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[#FF5A4E] hover:text-[var(--text-primary)]"
                title="Copy email address"
              >
                {copiedKey === "email" ? (
                  <Check className="h-3.5 w-3.5 text-[#FF5A4E]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#FF5A4E]" />
                )}
                {PROFILE.email}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Ink Navy Console & KPI Grid */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#F4F1EA]/12 bg-[#141B2D] text-[#F4F1EA] shadow-2xl">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#F4F1EA]/10 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A4E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EA]/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4F1EA]/15" />
                  <span className="ml-2 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-[#F4F1EA]/70">
                    <Terminal className="h-3.5 w-3.5 text-[#FF5A4E]" />
                    {consoleTab === "code" ? activeFocus.codeFile : "impact-metrics.json"}
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-[#F4F1EA]/8 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setConsoleTab("code")}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      consoleTab === "code"
                        ? "bg-[#FF5A4E] text-[#F4F1EA]"
                        : "text-[#F4F1EA]/65 hover:text-[#F4F1EA]"
                    }`}
                  >
                    Code
                  </button>
                  <button
                    type="button"
                    onClick={() => setConsoleTab("metrics")}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      consoleTab === "metrics"
                        ? "bg-[#FF5A4E] text-[#F4F1EA]"
                        : "text-[#F4F1EA]/65 hover:text-[#F4F1EA]"
                    }`}
                  >
                    Summary
                  </button>
                </div>
              </div>

              {/* Console Body */}
              <div className="p-5">
                {consoleTab === "code" ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(activeFocus.codeSnippet, "snippet", activeFocus.codeFile)
                      }
                      className="absolute right-0 top-0 inline-flex items-center gap-1 rounded-md border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[#F4F1EA]/75 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                    >
                      {copiedKey === "snippet" ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {copiedKey === "snippet" ? "Copied" : "Copy"}
                    </button>
                    <pre className="overflow-x-auto pt-1 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[#F4F1EA]/90">
                      <code>{activeFocus.codeSnippet}</code>
                    </pre>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs leading-relaxed text-[#F4F1EA]/85">
                    <p className="font-[family-name:var(--font-mono)] text-[#FF5A4E]">
                      {`// Professional Summary`}
                    </p>
                    <p>{PROFILE.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["MERN", "Next.js", "TypeScript", "Python", "FastAPI", "GenAI"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px]"
                          >
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* 4 KPI Stat Tiles */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#F4F1EA]/10 pt-5">
                  {PROFILE.heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="group rounded-xl border border-[#F4F1EA]/10 bg-[#1C253D]/70 p-3.5 transition hover:border-[#FF5A4E]/60"
                    >
                      <div className="font-[family-name:var(--font-space)] text-2xl font-bold text-[#F4F1EA] transition-colors group-hover:text-[#FF5A4E]">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs text-[#F4F1EA]/65">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
