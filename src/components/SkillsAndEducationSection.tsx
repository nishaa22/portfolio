"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Cpu,
  GraduationCap,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  EDUCATION,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface SkillsAndEducationSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onOpenProject: (id: string) => void;
}

export default function SkillsAndEducationSection({
  selectedSkill,
  onSelectSkill,
  onOpenProject,
}: SkillsAndEducationSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SKILL_CATEGORIES.filter(
      (cat) => activeCategory === "all" || cat.id === activeCategory
    )
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) =>
          query ? item.toLowerCase().includes(query) : true
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const crossReferences = useMemo(() => {
    if (!selectedSkill) return null;
    const needle = selectedSkill.toLowerCase();

    const matchedProjects = PROJECTS.filter((p) =>
      p.tech.some(
        (t) =>
          t.toLowerCase().includes(needle) || needle.includes(t.toLowerCase())
      )
    );
    const matchedExperiences = EXPERIENCES.filter((e) =>
      e.skills.some(
        (s) =>
          s.toLowerCase().includes(needle) || needle.includes(s.toLowerCase())
      )
    );

    return { matchedProjects, matchedExperiences };
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-16 sm:py-20"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end lg:gap-6">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
              03 / Technical Arsenal & Credentials
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight sm:text-4xl">
              Skills Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              Tap any technology chip to trace where it was shipped across Nisha&apos;s roles and production projects.
            </p>
          </div>

          {/* Search Skills */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. FastAPI, Zod)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5 pl-10 pr-9 text-base font-medium outline-none transition focus:border-[#FF5A4E] sm:text-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear skill search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-subtle)] hover:text-[#FF5A4E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar -mx-1 mb-7 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition active:scale-95 ${
              activeCategory === "all"
                ? "bg-[#141B2D] text-[#F4F1EA] ring-2 ring-[#FF5A4E]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[#FF5A4E]"
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition active:scale-95 ${
                activeCategory === cat.id
                  ? "bg-[#141B2D] text-[#F4F1EA] ring-2 ring-[#FF5A4E]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[#FF5A4E]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition hover:border-[#FF5A4E]/50"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-[family-name:var(--font-space)] text-base font-bold">
                  <Cpu className="h-4 w-4 text-[#FF5A4E]" />
                  {category.name}
                </h3>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-subtle)]">
                  {category.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() =>
                        onSelectSkill(isSelected ? null : skill)
                      }
                      className={`rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium transition ${
                        isSelected
                          ? "bg-[#FF5A4E] text-[#F4F1EA] shadow-sm"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Skill Cross-Reference Panel */}
        {selectedSkill && crossReferences && (
          <div className="animate-fade-slide mt-8 rounded-2xl border border-[#FF5A4E]/50 bg-[#141B2D] p-6 text-[#F4F1EA] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EA]/12 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#FF5A4E]" />
                <span className="text-sm font-semibold">
                  Where{" "}
                  <span className="font-[family-name:var(--font-mono)] text-[#FF5A4E]">
                    {selectedSkill}
                  </span>{" "}
                  appears in Nisha&apos;s work:
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#F4F1EA]/20 px-2.5 py-1 text-xs text-[#F4F1EA]/80 hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="mb-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F4F1EA]/60">
                  Projects ({crossReferences.matchedProjects.length})
                </h4>
                {crossReferences.matchedProjects.length === 0 ? (
                  <p className="text-xs text-[#F4F1EA]/60">
                    Applied across production roles & client deliveries.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {crossReferences.matchedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onOpenProject(proj.id)}
                        className="flex w-full items-center justify-between rounded-xl border border-[#F4F1EA]/12 bg-[#1C253D] px-3.5 py-2.5 text-left text-xs transition hover:border-[#FF5A4E]"
                      >
                        <div>
                          <div className="font-semibold text-[#F4F1EA]">
                            {proj.title}
                          </div>
                          <div className="text-[#F4F1EA]/60">{proj.subtitle}</div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF5A4E]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="mb-2.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#F4F1EA]/60">
                  Experience ({crossReferences.matchedExperiences.length})
                </h4>
                {crossReferences.matchedExperiences.length === 0 ? (
                  <p className="text-xs text-[#F4F1EA]/60">
                    Used in specialized project deliverables.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {crossReferences.matchedExperiences.map((exp) => (
                      <a
                        key={exp.id}
                        href="#experience"
                        className="flex items-center justify-between rounded-xl border border-[#F4F1EA]/12 bg-[#1C253D] px-3.5 py-2.5 text-xs transition hover:border-[#FF5A4E]"
                      >
                        <div>
                          <div className="font-semibold text-[#F4F1EA]">
                            {exp.company}
                          </div>
                          <div className="text-[#F4F1EA]/60">
                            {exp.role} · {exp.period}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF5A4E]" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Education Credentials Strip */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-[#FF5A4E]" />
            <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold">
              Education
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#F4F1EA]/12 bg-[#141B2D] p-6 text-[#F4F1EA] shadow-sm transition hover:border-[#FF5A4E]/70"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#FF5A4E]/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FF5A4E]">
                    {edu.period}
                  </span>
                  <h4 className="mt-2 font-[family-name:var(--font-space)] text-lg font-bold sm:text-xl">
                    {edu.degree}
                  </h4>
                </div>

                <div className="flex shrink-0 flex-col items-end rounded-xl border border-[#F4F1EA]/15 bg-[#1C253D] px-4 py-3">
                  <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#F4F1EA]/60">
                    <Award className="h-3 w-3 text-[#FF5A4E]" />
                    Score
                  </span>
                  <span className="mt-0.5 font-[family-name:var(--font-space)] text-lg font-bold text-[#FF5A4E]">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
