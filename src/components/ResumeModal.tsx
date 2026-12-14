"use client";

import React from "react";
import { Download, ExternalLink, X } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="cv-print-overlay fixed inset-0 z-50 flex items-end justify-center overscroll-none bg-[#141B2D]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="CV Preview"
    >
      <div
        className="cv-print-sheet animate-sheet-up relative max-h-[92vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-3xl border border-[#141B2D]/20 bg-[#F4F1EA] p-4 text-[#141B2D] shadow-2xl sm:max-h-[90vh] sm:rounded-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#141B2D]/12 pb-4">
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#FF5A4E]">
            Interactive CV Sheet
          </span>
          <div className="flex items-center gap-2">
            <a
              href="/Nisha_Rani_Resume.pdf"
              download="Nisha Rani Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#141B2D] px-3.5 py-2 text-xs font-semibold text-[#F4F1EA] transition hover:bg-[#FF5A4E]"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#141B2D]/20 text-[#141B2D] hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* CV Header */}
        <div className="border-b-2 border-[#141B2D] pb-4 text-center print:border-b print:pb-1.5">
          <h2 className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight sm:text-3xl print:text-[18px] print:leading-tight">
            {PROFILE.name.toUpperCase()}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#FF5A4E] print:mt-0.5 print:text-[10.5px] print:leading-tight">
            {PROFILE.title} | {PROFILE.tagline}
          </p>
          <p className="mt-1.5 text-xs text-[#141B2D]/75 print:mt-0.5 print:text-[9.5px] print:leading-tight">
            {PROFILE.location} |{" "}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="underline decoration-[#141B2D]/25 underline-offset-2 transition hover:text-[#FF5A4E] hover:decoration-[#FF5A4E]"
            >
              {PROFILE.phone}
            </a>{" "}
            |{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline decoration-[#141B2D]/25 underline-offset-2 transition hover:text-[#FF5A4E] hover:decoration-[#FF5A4E]"
            >
              {PROFILE.email}
            </a>
          </p>
          <p className="mt-0.5 text-xs text-[#141B2D]/75 print:mt-0 print:text-[9.5px] print:leading-tight">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#141B2D]/25 underline-offset-2 transition hover:text-[#FF5A4E] hover:decoration-[#FF5A4E]"
            >
              {PROFILE.linkedinDisplay}
            </a>{" "}
            |{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#141B2D]/25 underline-offset-2 transition hover:text-[#FF5A4E] hover:decoration-[#FF5A4E]"
            >
              {PROFILE.githubDisplay}
            </a>
          </p>
        </div>

        {/* Summary */}
        <div className="mt-5 print:mt-2">
          <h3 className="border-b border-[#141B2D]/20 pb-1 font-[family-name:var(--font-space)] text-xs font-bold uppercase tracking-wider text-[#141B2D] print:pb-0.5 print:text-[9.5px]">
            Professional Summary
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#141B2D]/85 sm:text-sm print:mt-1 print:text-[9.3px] print:leading-[1.28]">
            {PROFILE.summary}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mt-5 print:mt-2">
          <h3 className="border-b border-[#141B2D]/20 pb-1 font-[family-name:var(--font-space)] text-xs font-bold uppercase tracking-wider text-[#141B2D] print:pb-0.5 print:text-[9.5px]">
            Technical Skills
          </h3>
          <div className="mt-2 space-y-1 text-xs leading-relaxed print:mt-1 print:space-y-0.5 print:text-[9.3px] print:leading-[1.26]">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <strong className="text-[#141B2D]">{cat.name}:</strong>{" "}
                <span className="text-[#141B2D]/80">{cat.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-5 print:mt-2">
          <h3 className="border-b border-[#141B2D]/20 pb-1 font-[family-name:var(--font-space)] text-xs font-bold uppercase tracking-wider text-[#141B2D] print:pb-0.5 print:text-[9.5px]">
            Professional Experience
          </h3>
          <div className="mt-2.5 space-y-3.5 print:mt-1 print:space-y-1.5">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="print:break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold print:text-[9.8px] print:leading-tight">
                  <span>
                    {exp.role} | {exp.company}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[#FF5A4E] print:text-[9px]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#141B2D]/80 print:mt-0.5 print:space-y-0 print:pl-3.5 print:text-[9.1px] print:leading-[1.24]">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="mt-5 print:mt-2">
          <h3 className="border-b border-[#141B2D]/20 pb-1 font-[family-name:var(--font-space)] text-xs font-bold uppercase tracking-wider text-[#141B2D] print:pb-0.5 print:text-[9.5px]">
            Projects
          </h3>
          <div className="mt-2.5 space-y-3 print:mt-1 print:space-y-1.5">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="print:break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold print:text-[9.8px] print:leading-tight">
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#141B2D] underline decoration-[#141B2D]/25 underline-offset-2 transition hover:text-[#FF5A4E] hover:decoration-[#FF5A4E]"
                    >
                      <span>
                        {proj.title} — {proj.subtitle}
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#FF5A4E] print:h-2.5 print:w-2.5" />
                    </a>
                  ) : (
                    <span>
                      {proj.title} — {proj.subtitle}
                    </span>
                  )}
                  {proj.liveUrl && proj.liveLabel && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[#FF5A4E] underline decoration-[#FF5A4E]/40 underline-offset-2 transition hover:decoration-[#FF5A4E] print:text-[9px]"
                    >
                      <span>{proj.liveLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 print:h-2.5 print:w-2.5" />
                    </a>
                  )}
                </div>
                <div className="text-[11px] font-medium text-[#141B2D]/65 print:text-[8.8px] print:leading-tight">
                  Tech: {proj.tech.join(", ")}
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#141B2D]/80 print:mt-0.5 print:space-y-0 print:pl-3.5 print:text-[9.1px] print:leading-[1.24]">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-5 print:mt-2 print:break-inside-avoid">
          <h3 className="border-b border-[#141B2D]/20 pb-1 font-[family-name:var(--font-space)] text-xs font-bold uppercase tracking-wider text-[#141B2D] print:pb-0.5 print:text-[9.5px]">
            Education
          </h3>
          <div className="mt-2 space-y-1 text-xs print:mt-1 print:space-y-0.5 print:text-[9.3px] print:leading-tight">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">{edu.degree}</span>
                <span className="font-[family-name:var(--font-mono)] text-[#141B2D]/80">
                  {edu.period} | {edu.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
