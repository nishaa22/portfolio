"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  Database,
  FileText,
  Globe,
  Layers,
  MapPin,
  Pause,
  Play,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE, ROLE_FOCUSES } from "@/data/portfolio";

interface HeroSectionProps {
  onNotify: (message: string) => void;
  onOpenResume: () => void;
}

const ARCH_LAYERS = [
  {
    id: "client",
    label: "Client UI",
    tech: "React.js · Next.js · TypeScript",
    detail: "40+ SEO pages, 15+ freelance screens, MUI, AntD, Chakra & Tailwind CSS.",
    icon: Globe,
  },
  {
    id: "state",
    label: "State & Sync",
    tech: "Redux Toolkit · React Query · WebSockets",
    detail: "Real-time repair alerts, AG Grid data tables, Recharts & Zod validation.",
    icon: Layers,
  },
  {
    id: "server",
    label: "API & Server",
    tech: "Node.js · Express.js · Python · FastAPI",
    detail: "40+ RESTful APIs integrated across multi-tenant portals & payment gateways.",
    icon: Server,
  },
  {
    id: "data",
    label: "Data & GenAI",
    tech: "MongoDB · GenAI Workflows",
    detail: "End-to-end MERN schemas, challan ledgers & emerging Generative AI services.",
    icon: Database,
  },
] as const;

function useAnimatedCount(target: number, durationMs = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return value;
}

function StatCounter({ rawValue }: { rawValue: string }) {
  const numeric = parseInt(rawValue.replace(/\D/g, ""), 10) || 0;
  const suffix = rawValue.replace(/[0-9]/g, "");
  const count = useAnimatedCount(numeric);
  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function HeroSection({
  onNotify,
  onOpenResume,
}: HeroSectionProps) {
  const [activeFocusId, setActiveFocusId] = useState(ROLE_FOCUSES[0].id);
  const [autoCycle, setAutoCycle] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [consoleTab, setConsoleTab] = useState<"code" | "flow" | "metrics">("code");
  const [activeLayerId, setActiveLayerId] = useState<string>(ARCH_LAYERS[0].id);
  const [pointer, setPointer] = useState({ x: 75, y: 20 });

  const activeFocus =
    ROLE_FOCUSES.find((item) => item.id === activeFocusId) ?? ROLE_FOCUSES[0];

  const activeLayer =
    ARCH_LAYERS.find((layer) => layer.id === activeLayerId) ?? ARCH_LAYERS[0];

  useEffect(() => {
    if (!autoCycle) return;
    const interval = setInterval(() => {
      setActiveFocusId((prev) => {
        const idx = ROLE_FOCUSES.findIndex((f) => f.id === prev);
        const nextIdx = (idx + 1) % ROLE_FOCUSES.length;
        return ROLE_FOCUSES[nextIdx].id;
      });
    }, 5500);
    return () => clearInterval(interval);
  }, [autoCycle]);

  const codeLines = useMemo(() => activeFocus.codeSnippet.split("\n"), [activeFocus]);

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

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section
      id="about"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-architect-grid"
    >
      {/* Interactive Desktop Pointer Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(255, 90, 78, 0.11), transparent 65%)`,
        }}
      />

      {/* Ambient Coral Orbs for Mobile + Desktop Depth */}
      <div
        aria-hidden="true"
        className="animate-coral-glow pointer-events-none absolute -top-24 right-[-4rem] h-72 w-72 rounded-full bg-[#FF5A4E]/12 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#141B2D]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-7">
            {/* Availability + Location Badge */}
            <div
              className="animate-hero-enter mb-5 flex flex-wrap items-center gap-2 sm:mb-6 sm:gap-3"
              style={{ animationDelay: "40ms" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A4E]/35 bg-[#FF5A4E]/10 px-3 py-1.5 text-[11px] font-semibold text-[#FF5A4E] sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FF5A4E]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5A4E]" />
                </span>
                Open to Full-Stack & Frontend Roles
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-muted)] sm:text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF5A4E]" />
                {PROFILE.location}
              </span>
            </div>

            {/* Name & Title */}
            <div
              className="animate-hero-enter"
              style={{ animationDelay: "110ms" }}
            >
              <p className="mb-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E] sm:mb-2 sm:text-xs sm:tracking-[0.2em]">
                {PROFILE.title}
              </p>
              <h1 className="font-[family-name:var(--font-space)] text-[2.45rem] font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>
              <div className="mt-3 h-1 w-16 rounded-full bg-[#FF5A4E] sm:w-20" />
            </div>

            {/* Interactive Role Focus Switcher */}
            <div
              className="animate-hero-enter mt-6"
              style={{ animationDelay: "180ms" }}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] sm:text-xs">
                  Interactive Focus — Tap to switch
                </p>
                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[var(--text-muted)] transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                  aria-label={autoCycle ? "Pause auto cycle" : "Resume auto cycle"}
                >
                  {autoCycle ? (
                    <>
                      <Pause className="h-2.5 w-2.5 text-[#FF5A4E]" />
                      Auto
                    </>
                  ) : (
                    <>
                      <Play className="h-2.5 w-2.5 text-[#FF5A4E]" />
                      Paused
                    </>
                  )}
                </button>
              </div>

              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                {ROLE_FOCUSES.map((focus) => {
                  const active = focus.id === activeFocusId;
                  return (
                    <button
                      key={focus.id}
                      type="button"
                      onClick={() => {
                        setActiveFocusId(focus.id);
                        setAutoCycle(false);
                      }}
                      className={`shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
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
              className="animate-hero-enter mt-4 sm:mt-5"
              style={{ animationDelay: "240ms" }}
            >
              <div
                key={activeFocus.id}
                className="animate-fade-slide rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-4 shadow-sm backdrop-blur-sm sm:p-5"
              >
                <h2 className="font-[family-name:var(--font-space)] text-lg font-semibold leading-snug sm:text-2xl">
                  {activeFocus.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-2.5 sm:text-base">
                  {activeFocus.subtext}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                  {activeFocus.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5A4E]/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#FF5A4E] sm:text-xs"
                    >
                      <Sparkles className="h-3 w-3 shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile-First CTAs & Social Strip */}
            <div
              className="animate-hero-enter mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: "300ms" }}
            >
              <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:flex sm:items-center sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#FF5A4E] px-5 py-3 text-sm font-semibold text-[#F4F1EA] shadow-sm transition hover:bg-[#ff4234] active:scale-[0.97]"
                >
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E] active:scale-[0.97]"
                >
                  <FileText className="h-4 w-4" />
                  Interactive CV
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email", "Email")}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[#FF5A4E] hover:text-[var(--text-primary)] active:scale-[0.98] sm:flex-initial"
                  title="Copy email address"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#FF5A4E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-[#FF5A4E]" />
                  )}
                  <span className="truncate">{PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:border-[#FF5A4E] hover:text-[#FF5A4E] active:scale-95"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:border-[#FF5A4E] hover:text-[#FF5A4E] active:scale-95"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive Ink Navy Console & KPI Grid */}
          <div
            className="animate-hero-enter min-w-0 lg:col-span-5"
            style={{ animationDelay: "260ms" }}
          >
            <div className="animate-float-slow overflow-hidden rounded-2xl border border-[#F4F1EA]/12 bg-[#141B2D] text-[#F4F1EA] shadow-2xl">
              {/* Terminal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4F1EA]/10 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5A4E]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F4F1EA]/30" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F4F1EA]/15" />
                  <span className="ml-1.5 flex min-w-0 items-center gap-1.5 truncate font-[family-name:var(--font-mono)] text-[11px] text-[#F4F1EA]/75 sm:text-xs">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-[#FF5A4E]" />
                    <span className="truncate">
                      {consoleTab === "code"
                        ? activeFocus.codeFile
                        : consoleTab === "flow"
                        ? "system-flow.arch"
                        : "profile.summary"}
                    </span>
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
                    onClick={() => setConsoleTab("flow")}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      consoleTab === "flow"
                        ? "bg-[#FF5A4E] text-[#F4F1EA]"
                        : "text-[#F4F1EA]/65 hover:text-[#F4F1EA]"
                    }`}
                  >
                    Flow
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
                    Bio
                  </button>
                </div>
              </div>

              {/* Console Body */}
              <div className="p-4 sm:p-5">
                {consoleTab === "code" && (
                  <div className="animate-fade-slide relative">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(activeFocus.codeSnippet, "snippet", activeFocus.codeFile)
                      }
                      className="absolute right-0 top-0 z-10 inline-flex items-center gap-1 rounded-md border border-[#F4F1EA]/15 bg-[#1C253D] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[#F4F1EA]/80 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                    >
                      {copiedKey === "snippet" ? (
                        <Check className="h-3 w-3 text-[#FF5A4E]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {copiedKey === "snippet" ? "Copied" : "Copy"}
                    </button>

                    <div className="overflow-x-auto pt-1 font-[family-name:var(--font-mono)] text-[11px] leading-relaxed sm:text-xs">
                      {codeLines.map((line, i) => (
                        <div key={`${activeFocus.id}-${i}`} className="flex gap-3 whitespace-pre">
                          <span className="w-4 shrink-0 select-none text-right text-[#F4F1EA]/30">
                            {i + 1}
                          </span>
                          <span
                            className={
                              line.includes("export") ||
                              line.includes("from") ||
                              line.includes("async") ||
                              line.includes("@app")
                                ? "text-[#FF5A4E]"
                                : "text-[#F4F1EA]/90"
                            }
                          >
                            {line || " "}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {consoleTab === "flow" && (
                  <div className="animate-fade-slide space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      {ARCH_LAYERS.map((layer) => {
                        const Icon = layer.icon;
                        const selected = layer.id === activeLayerId;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => setActiveLayerId(layer.id)}
                            className={`flex items-center gap-2 rounded-xl border p-2.5 text-left transition active:scale-[0.98] ${
                              selected
                                ? "border-[#FF5A4E] bg-[#FF5A4E]/15 text-[#F4F1EA]"
                                : "border-[#F4F1EA]/12 bg-[#1C253D]/80 text-[#F4F1EA]/75 hover:border-[#FF5A4E]/50"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#FF5A4E]" />
                            <span className="truncate text-xs font-semibold">
                              {layer.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      key={activeLayer.id}
                      className="animate-fade-slide rounded-xl border border-[#F4F1EA]/12 bg-[#1C253D] p-3.5"
                    >
                      <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FF5A4E]">
                        {activeLayer.tech}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#F4F1EA]/85">
                        {activeLayer.detail}
                      </p>
                    </div>
                  </div>
                )}

                {consoleTab === "metrics" && (
                  <div className="animate-fade-slide space-y-3 text-xs leading-relaxed text-[#F4F1EA]/85">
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

                {/* 4 Animated Count-Up KPI Stat Tiles */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#F4F1EA]/10 pt-4 sm:mt-6 sm:gap-3 sm:pt-5">
                  {PROFILE.heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="group rounded-xl border border-[#F4F1EA]/10 bg-[#1C253D]/70 p-3 transition hover:-translate-y-0.5 hover:border-[#FF5A4E]/60 active:scale-[0.98] sm:p-3.5"
                    >
                      <div className="font-[family-name:var(--font-space)] text-xl font-bold text-[#F4F1EA] transition-colors group-hover:text-[#FF5A4E] sm:text-2xl">
                        <StatCounter rawValue={stat.value} />
                      </div>
                      <div className="mt-0.5 text-[11px] text-[#F4F1EA]/65 sm:text-xs">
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
