"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Approach", href: "#approach" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

type SiteNavbarProps = {
  ready: boolean;
  scrolled: boolean;
  activeSection: string;
};

export function SiteNavbar({ ready, scrolled, activeSection }: SiteNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-40 px-4 py-3 sm:px-6"
      initial={{ opacity: 0, y: -24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
    >
      <nav
        className={`relative mx-auto flex h-[3.25rem] max-w-7xl items-center justify-between rounded-full border px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300 sm:px-5 ${
          scrolled
            ? "border-cyan-200/12 bg-[#061010]/78 shadow-2xl shadow-black/25 backdrop-blur-xl"
            : "border-white/[0.06] bg-[#061010]/42 backdrop-blur-md"
        }`}
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className="relative text-sm font-semibold tracking-normal text-white transition hover:text-cyan-100 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-cyan-200/60 after:shadow-[0_0_12px_rgba(103,232,249,0.65)]"
        >
          Ruchita Godse
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);

            return (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:text-white"
              >
                {item.label}
                <span
                  className={`absolute bottom-1.5 left-1/2 h-px -translate-x-1/2 rounded-full bg-cyan-300 transition-all duration-300 ${
                    isActive ? "w-5 opacity-100" : "w-0 opacity-0 group-hover:w-4 group-hover:opacity-80"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/Ruchita-Godse-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/[0.08] px-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/30 hover:bg-cyan-200/[0.12] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#061010]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan-200/15 bg-cyan-200/[0.08] text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/[0.12] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#061010] md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/88 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-200/10 text-cyan-100"
                      : "text-zinc-300 hover:bg-white/[0.055] hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-cyan-200" : "bg-white/15"
                    }`}
                  />
                </a>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
