"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Server,
  X,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  activeProjectId: string | null;
  onOpenProject: (id: string | null) => void;
  selectedSkill: string | null;
  onClearSkill: () => void;
}

const CATEGORIES = [
  "All",
  "Enterprise & Data",
  "Full-Stack MERN",
  "Next.js & Scale",
] as const;

export default function ProjectsSection({
  activeProjectId,
  onOpenProject,
  selectedSkill,
  onClearSkill,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSkill =
        !selectedSkill ||
        project.tech.some(
          (t) =>
            t.toLowerCase().includes(selectedSkill.toLowerCase()) ||
            selectedSkill.toLowerCase().includes(t.toLowerCase())
        );
      return matchesCategory && matchesSkill;
    });
  }, [selectedCategory, selectedSkill]);

  const activeProject: ProjectItem | undefined = PROJECTS.find(
    (p) => p.id === activeProjectId
  );

  const openModal = (project: ProjectItem) => {
    setActiveModuleIndex(0);
    onOpenProject(project.id);
  };

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header & Category Filters */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end lg:gap-6">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
              02 / Selected Systems & Live Products
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              Tap any project card to open its interactive portal & architecture breakdown.
            </p>
          </div>

          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition active:scale-95 ${
                    isSelected
                      ? "bg-[#141B2D] text-[#F4F1EA] ring-2 ring-[#FF5A4E]"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[#FF5A4E] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Pill */}
        {selectedSkill && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FF5A4E]/40 bg-[#FF5A4E]/10 px-4 py-3 text-sm">
            <span>
              Filtering projects by skill:{" "}
              <strong className="font-[family-name:var(--font-mono)] text-[#FF5A4E]">
                {selectedSkill}
              </strong>{" "}
              ({filteredProjects.length} match{filteredProjects.length === 1 ? "" : "es"})
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1 rounded-lg bg-[#141B2D] px-3 py-1 text-xs font-semibold text-[#F4F1EA] transition hover:bg-[#FF5A4E]"
            >
              <X className="h-3.5 w-3.5" />
              Clear skill filter
            </button>
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-10 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects match both{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                {selectedCategory}
              </span>{" "}
              and{" "}
              <span className="font-semibold text-[#FF5A4E]">
                {selectedSkill}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                onClearSkill();
              }}
              className="mt-4 rounded-xl bg-[#FF5A4E] px-4 py-2 text-xs font-semibold text-[#F4F1EA]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const isLeadCard = idx === 0 && filteredProjects.length >= 4;
              return (
                <article
                  key={project.id}
                  className={`group relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A4E] hover:shadow-xl ${
                    isLeadCard ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    {/* Top Row: Category + Stat Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-[#FF5A4E]/12 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#FF5A4E]">
                        {project.category}
                      </span>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A4E]" />
                          {project.liveLabel}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                          <Server className="h-3 w-3 text-[#FF5A4E]" />
                          Multi-Tenant Suite
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-4 font-[family-name:var(--font-space)] text-xl font-bold leading-snug transition-colors group-hover:text-[#FF5A4E] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)]">
                      {project.subtitle}
                    </p>

                    {/* Featured Stat Strip */}
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5">
                      <span className="font-[family-name:var(--font-space)] text-lg font-bold text-[#FF5A4E]">
                        {project.featuredStat.value}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {project.featuredStat.label}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack & Modal Trigger */}
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, isLeadCard ? 9 : 5).map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                      {project.tech.length > (isLeadCard ? 9 : 5) && (
                        <span className="rounded-md px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#FF5A4E]">
                          +{project.tech.length - (isLeadCard ? 9 : 5)} more
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="mt-4 flex w-full items-center justify-between rounded-xl bg-[#141B2D] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA] transition hover:bg-[#FF5A4E]"
                    >
                      <span>
                        Explore Architecture ({project.architectureModules.length}{" "}
                        {project.architectureModules.length === 1 ? "Module" : "Modules"})
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </ScrollReveal>

      {/* Interactive Architecture Case-Study Modal (Bottom sheet on mobile, centered on desktop) */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center overscroll-none bg-[#141B2D]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => onOpenProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="animate-sheet-up relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-[#F4F1EA]/15 bg-[#141B2D] p-5 text-[#F4F1EA] shadow-2xl sm:rounded-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile bottom-sheet visual handle */}
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#F4F1EA]/25 sm:hidden" />
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#F4F1EA]/12 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#FF5A4E]/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FF5A4E]">
                    {activeProject.category}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#F4F1EA]/65">
                    {activeProject.featuredStat.value} · {activeProject.featuredStat.label}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="text-sm text-[#F4F1EA]/70">{activeProject.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F4F1EA]/15 text-[#F4F1EA]/75 transition hover:border-[#FF5A4E] hover:text-[#FF5A4E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Project Highlights */}
            <div className="mt-5 space-y-2.5">
              {activeProject.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F1EA]/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A4E]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Interactive Module / Portal Explorer */}
            <div className="mt-7 rounded-2xl border border-[#F4F1EA]/12 bg-[#1C253D] p-5">
              <div className="mb-3 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#FF5A4E]">
                <Layers className="h-3.5 w-3.5" />
                Interactive Architecture Explorer
              </div>

              {/* Module Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-[#F4F1EA]/10 pb-3">
                {activeProject.architectureModules.map((mod, index) => {
                  const selected = index === activeModuleIndex;
                  return (
                    <button
                      key={mod.name}
                      type="button"
                      onClick={() => setActiveModuleIndex(index)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                        selected
                          ? "bg-[#FF5A4E] text-[#F4F1EA]"
                          : "bg-[#141B2D] text-[#F4F1EA]/70 hover:text-[#F4F1EA]"
                      }`}
                    >
                      {mod.name}
                    </button>
                  );
                })}
              </div>

              {/* Selected Module Details */}
              {activeProject.architectureModules[activeModuleIndex] && (
                <div
                  key={activeProject.architectureModules[activeModuleIndex].name}
                  className="animate-fade-slide pt-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-[family-name:var(--font-space)] text-lg font-bold">
                      {activeProject.architectureModules[activeModuleIndex].name}
                    </h4>
                    <span className="rounded-full border border-[#FF5A4E]/40 bg-[#FF5A4E]/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#FF5A4E]">
                      {activeProject.architectureModules[activeModuleIndex].badge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#F4F1EA]/80">
                    {activeProject.architectureModules[activeModuleIndex].description}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeProject.architectureModules[
                      activeModuleIndex
                    ].capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs text-[#F4F1EA]/85 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A4E]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Full Tech Stack & Live Link Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#F4F1EA]/85"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A4E] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA] transition hover:bg-[#ff4234]"
                >
                  Visit {activeProject.liveLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
