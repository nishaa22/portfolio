"use client";

import React, { useEffect, useState } from "react";
import {
  Command,
  FileText,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

interface NavbarProps {
  theme: "pearl" | "ink";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, scrolled)));

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/88 backdrop-blur-md transition-colors duration-300">
      {/* Electric Coral Scroll Progress Bar */}
      <div
        className="h-[3px] bg-[#FF5A4E] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 font-[family-name:var(--font-space)] text-base font-bold tracking-tight sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#141B2D] text-xs font-bold text-[#F4F1EA] ring-1 ring-[#F4F1EA]/15 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-sm">
            NR<span className="text-[#FF5A4E]">.</span>
          </span>
          <span className="truncate">
            Nisha Rani
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#FF5A4E]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#FF5A4E]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[#FF5A4E] hover:text-[var(--text-primary)] sm:flex"
            title="Open Quick Command Palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5 text-[#FF5A4E]" />
            <span>Quick Jump</span>
            <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold transition hover:border-[#FF5A4E] hover:text-[#FF5A4E] sm:flex"
          >
            <FileText className="h-3.5 w-3.5" />
            CV Preview
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme polarity"
            className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-semibold transition hover:border-[#FF5A4E]"
            title={
              theme === "pearl"
                ? "Switch to Ink Navy mode (#141B2D)"
                : "Switch to Pearl White mode (#F4F1EA)"
            }
          >
            {theme === "pearl" ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[#141B2D]" />
                <span className="hidden lg:inline">Ink Mode</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FF5A4E]" />
                <span className="hidden lg:inline">Pearl Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="animate-fade-slide border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3.5 shadow-lg md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition active:scale-[0.98] ${
                  activeSection === link.id
                    ? "bg-[#FF5A4E]/12 text-[#FF5A4E]"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-card)]"
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="h-2 w-2 rounded-full bg-[#FF5A4E]" />
                )}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-[var(--border-subtle)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] py-2 text-xs font-semibold active:scale-[0.98]"
              >
                <FileText className="h-3.5 w-3.5" />
                CV Preview
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommand();
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FF5A4E] py-2 text-xs font-semibold text-[#F4F1EA] active:scale-[0.98]"
              >
                <Command className="h-3.5 w-3.5" />
                Quick Jump
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
