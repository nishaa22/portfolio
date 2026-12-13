"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsAndEducationSection from "@/components/SkillsAndEducationSection";
import ContactSection from "@/components/ContactSection";
import CommandPalette from "@/components/CommandPalette";
import ResumeModal from "@/components/ResumeModal";

export default function PortfolioApp() {
  const [theme, setTheme] = useState<"pearl" | "ink">("pearl");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (theme === "ink") {
      document.documentElement.setAttribute("data-theme", "ink");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "pearl" ? "ink" : "pearl";
      notify(
        next === "ink"
          ? "Switched to Ink Navy mode"
          : "Switched to Pearl White mode"
      );
      return next;
    });
  }, [notify]);

  return (
    <div className="flex min-h-screen flex-col print:block print:min-h-0">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className={resumeOpen ? "flex-1 no-print" : "flex-1"}>
        <HeroSection
          onNotify={notify}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ExperienceSection
          selectedSkill={selectedSkill}
          onSelectSkill={(skill) => setSelectedSkill(skill)}
        />

        <ProjectsSection
          activeProjectId={activeProjectId}
          onOpenProject={setActiveProjectId}
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />

        <SkillsAndEducationSection
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          onOpenProject={(id) => setActiveProjectId(id)}
        />

        <ContactSection onNotify={notify} />
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProject={(id) => setActiveProjectId(id)}
        onSelectSkill={(skill) => setSelectedSkill(skill)}
        onOpenResume={() => setResumeOpen(true)}
        onNotify={notify}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print animate-fade-slide fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#FF5A4E]/40 bg-[#141B2D] px-4 py-3 text-xs font-semibold text-[#F4F1EA] shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5A4E]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
