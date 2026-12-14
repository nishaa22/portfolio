"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "pearl" | "ink";
  onToggleTheme: () => void;
  onOpenProject: (id: string) => void;
  onSelectSkill: (skill: string) => void;
  onOpenResume: () => void;
  onNotify: (msg: string) => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: "nav" | "project" | "skill" | "action";
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenProject,
  onSelectSkill,
  onOpenResume,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      { id: "nav-about", group: "Sections", label: "Jump to About / Hero", hint: "#about", icon: "nav", run: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-exp", group: "Sections", label: "Jump to Professional Experience", hint: "#experience", icon: "nav", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-proj", group: "Sections", label: "Jump to Featured Projects", hint: "#projects", icon: "nav", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-skills", group: "Sections", label: "Jump to Skills & Education", hint: "#skills", icon: "nav", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-contact", group: "Sections", label: "Jump to Contact & Inquiry", hint: "#contact", icon: "nav", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "act-theme",
        group: "Quick Actions",
        label: theme === "pearl" ? "Switch to Ink Navy Theme (#141B2D)" : "Switch to Pearl White Theme (#F4F1EA)",
        hint: "Theme",
        icon: "action",
        run: onToggleTheme,
      },
      {
        id: "act-cv",
        group: "Quick Actions",
        label: "Open Interactive CV Preview",
        hint: "Download PDF",
        icon: "action",
        run: onOpenResume,
      },
      {
        id: "act-email",
        group: "Quick Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        icon: "action",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onNotify(`Copied Email: ${PROFILE.email}`);
        },
      },
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      label: proj.title,
      hint: proj.liveLabel ?? proj.category,
      icon: "project",
      run: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        onOpenProject(proj.id);
      },
    }));

    const skillItems: PaletteItem[] = SKILL_CATEGORIES.flatMap((cat) =>
      cat.items.map((skill) => ({
        id: `skill-${skill}`,
        group: "Filter by Skill",
        label: skill,
        hint: cat.name,
        icon: "skill",
        run: () => {
          onSelectSkill(skill);
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        },
      }))
    );

    return [...actionItems, ...navItems, ...projectItems, ...skillItems];
  }, [theme, onToggleTheme, onOpenResume, onNotify, onOpenProject, onSelectSkill]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  const safeIndex = selectedIndex < filtered.length ? selectedIndex : 0;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        const action = filtered[safeIndex].run;
        onClose();
        setTimeout(action, 30);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, safeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overscroll-none bg-[#141B2D]/75 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
    >
      <div
        className="animate-fade-slide w-full max-w-xl overflow-hidden rounded-2xl border border-[#F4F1EA]/15 bg-[#141B2D] text-[#F4F1EA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#F4F1EA]/12 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#FF5A4E]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a section, project, or skill (e.g. Next.js, Fleet, Ink)..."
            className="w-full bg-transparent text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/45 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="rounded-lg p-1 text-[#F4F1EA]/60 hover:text-[#FF5A4E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto overscroll-contain p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#F4F1EA]/55">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onClose();
                    setTimeout(item.run, 30);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition ${
                    active
                      ? "bg-[#FF5A4E] text-[#F4F1EA]"
                      : "text-[#F4F1EA]/85 hover:bg-[#1C253D]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon === "project" && <FolderGit2 className="h-4 w-4 shrink-0" />}
                    {item.icon === "skill" && <Sparkles className="h-4 w-4 shrink-0" />}
                    {item.icon === "nav" && <ArrowRight className="h-4 w-4 shrink-0" />}
                    {item.icon === "action" &&
                      (item.id === "act-theme" ? (
                        theme === "pearl" ? (
                          <Moon className="h-4 w-4 shrink-0" />
                        ) : (
                          <Sun className="h-4 w-4 shrink-0" />
                        )
                      ) : item.id === "act-cv" ? (
                        <FileText className="h-4 w-4 shrink-0" />
                      ) : (
                        <Copy className="h-4 w-4 shrink-0" />
                      ))}
                    <div>
                      <div className="font-semibold">{item.label}</div>
                      <div
                        className={`text-[10px] ${
                          active ? "text-[#F4F1EA]/85" : "text-[#F4F1EA]/50"
                        }`}
                      >
                        {item.group}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[11px] ${
                      active ? "text-[#F4F1EA]" : "text-[#FF5A4E]"
                    }`}
                  >
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#F4F1EA]/12 px-4 py-2.5 font-[family-name:var(--font-mono)] text-[10px] text-[#F4F1EA]/55">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
