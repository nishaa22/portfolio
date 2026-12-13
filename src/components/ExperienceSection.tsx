"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, CheckCircle2, Layers } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { EXPERIENCES } from "@/data/portfolio";

interface ExperienceSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export default function ExperienceSection({
  selectedSkill,
  onSelectSkill,
}: ExperienceSectionProps) {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const [showAll, setShowAll] = useState(false);

  const activeExperience =
    EXPERIENCES.find((exp) => exp.id === activeId) ?? EXPERIENCES[0];

  const handleSkillClick = (skill: string) => {
    onSelectSkill(skill);
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-16 sm:py-20"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
              01 / Career Trajectory
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight sm:text-4xl">
              Professional Experience
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              3+ years progressing from reusable UI architecture to full-stack MERN delivery, Python, FastAPI, and GenAI.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
          >
            <Layers className="h-3.5 w-3.5 text-[#FF5A4E]" />
            {showAll ? "Interactive Split View" : "Expand Full Timeline"}
          </button>
        </div>

        {showAll ? (
          <div className="grid gap-5 md:grid-cols-2">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition hover:border-[#FF5A4E]/60"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-md bg-[#FF5A4E]/12 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FF5A4E]">
                      {exp.type} · {exp.durationBadge}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-space)] text-xl font-bold">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[var(--text-muted)]">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                    <Calendar className="h-3 w-3 text-[#FF5A4E]" />
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A4E]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {exp.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => handleSkillClick(skill)}
                      className={`rounded-lg px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] transition ${
                        selectedSkill === skill
                          ? "bg-[#FF5A4E] text-[#F4F1EA]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Left Company Selector Rail — 2x2 grid on mobile, vertical rail on desktop */}
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-5 lg:flex lg:flex-col lg:gap-3" role="tablist" aria-label="Work history">
              {EXPERIENCES.map((exp, index) => {
                const isActive = exp.id === activeId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(exp.id)}
                    className={`group relative flex w-full flex-col rounded-2xl border p-3 text-left transition-all active:scale-[0.98] sm:p-4 ${
                      isActive
                        ? "border-[#FF5A4E] bg-[#141B2D] text-[#F4F1EA] shadow-lg"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[#FF5A4E]/50"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider sm:text-[11px] ${
                          isActive ? "text-[#FF5A4E]" : "text-[var(--text-subtle)]"
                        }`}
                      >
                        0{index + 1} · {exp.type}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] sm:px-2.5 sm:text-[11px] ${
                          isActive
                            ? "bg-[#FF5A4E]/20 text-[#FF5A4E]"
                            : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"
                        }`}
                      >
                        {exp.durationBadge}
                      </span>
                    </div>

                    <div className="mt-1.5 font-[family-name:var(--font-space)] text-sm font-bold leading-tight sm:text-lg">
                      {exp.company}
                    </div>
                    <div
                      className={`mt-0.5 text-xs font-medium sm:text-sm ${
                        isActive ? "text-[#F4F1EA]/80" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {exp.role}
                    </div>
                    <div
                      className={`mt-2 hidden items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs sm:flex ${
                        isActive ? "text-[#F4F1EA]/65" : "text-[var(--text-subtle)]"
                      }`}
                    >
                      <Calendar className="h-3 w-3 text-[#FF5A4E]" />
                      {exp.period}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Role Detail Card */}
            <div className="lg:col-span-7">
              <div
                key={activeExperience.id}
                className="animate-fade-slide flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5A4E]">
                        <Briefcase className="h-3.5 w-3.5" />
                        {activeExperience.company}
                      </div>
                      <h3 className="mt-1.5 font-[family-name:var(--font-space)] text-xl font-bold sm:text-3xl">
                        {activeExperience.role}
                      </h3>
                    </div>

                    <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium sm:text-xs">
                      {activeExperience.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-5 sm:text-base">
                    {activeExperience.summary}
                  </p>

                  {/* 3 Role Metrics */}
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
                    {activeExperience.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5 sm:p-3.5"
                      >
                        <div className="font-[family-name:var(--font-space)] text-sm font-bold text-[#FF5A4E] sm:text-xl">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium text-[var(--text-muted)] sm:text-xs">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key Contributions */}
                  <div className="mt-6">
                    <h4 className="mb-3 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                      Key Contributions
                    </h4>
                    <ul className="space-y-3 text-sm leading-relaxed text-[var(--text-primary)]">
                      {activeExperience.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A4E]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Clickable Skills Footer */}
                <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                  <div className="mb-2.5 flex items-center justify-between text-xs text-[var(--text-subtle)]">
                    <span>Technologies applied (click to cross-reference):</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeExperience.skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillClick(skill)}
                        className={`rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium transition ${
                          selectedSkill === skill
                            ? "bg-[#FF5A4E] text-[#F4F1EA]"
                            : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}
