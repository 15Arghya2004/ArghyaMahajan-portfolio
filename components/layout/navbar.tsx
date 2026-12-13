"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Credentials", href: "#qualifications" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("resize", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#070b12]/85 backdrop-blur-xl">
      <Container className="px-4 sm:px-6 lg:px-8">
        <nav
          className="flex h-[72px] items-center"
          aria-label="Primary navigation"
        >
          <a
            href="#top"
            className="flex min-h-11 shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-white"
            aria-label="Arghya Mahajan, back to top"
          >
            <span className="flex size-9 items-center justify-center rounded-md border border-accent/25 bg-accent/[0.07] font-mono text-xs text-accent">
              AM
            </span>
            <span className="hidden sm:inline">Arghya Mahajan</span>
          </a>

          <div className="ml-auto hidden items-center gap-4 lg:flex xl:gap-7">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm text-slate-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <span
            className="ml-5 hidden items-center gap-3 lg:flex"
          >
            <a
              href="https://github.com/15Arghya2004"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-medium text-slate-400 transition-colors hover:text-accent"
              aria-label="Arghya Mahajan on GitHub (opens in a new tab)"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/arghya-mahajan/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/[0.07] px-4 text-sm font-semibold text-accent transition-colors hover:border-accent/50 lg:inline-flex"
              aria-label="Arghya Mahajan on LinkedIn (opens in a new tab)"
            >
              LinkedIn
            </a>
          </span>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md border border-white/10 text-slate-200 lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-1 h-px w-5 bg-current transition-transform ${
                  isOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-px w-5 bg-current transition-opacity ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[13px] h-px w-5 bg-current transition-transform ${
                  isOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>

        <div
          id="mobile-navigation"
          hidden={!isOpen}
          className={`overflow-hidden border-t border-white/[0.07] lg:hidden ${
            isOpen ? "max-h-96 pb-5" : "max-h-0"
          } transition-[max-height,padding] duration-300`}
        >
          <div className="grid gap-1 pt-3">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm text-slate-300 hover:bg-white/[0.04] hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href="https://github.com/15Arghya2004"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/[0.10] px-4 text-sm font-semibold text-slate-200"
                aria-label="Arghya Mahajan on GitHub (opens in a new tab)"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/arghya-mahajan/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-accent/25 bg-accent/[0.07] px-4 text-sm font-semibold text-accent"
                aria-label="Arghya Mahajan on LinkedIn (opens in a new tab)"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
