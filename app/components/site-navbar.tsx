"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

type SiteNavbarProps = {
  scrolled: boolean;
  activeSection: string;
};

export function SiteNavbar({ scrolled, activeSection }: SiteNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsideClick);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsideClick);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-40 px-5 transition-colors sm:px-8 lg:px-12 ${scrolled || menuOpen ? "border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md" : "bg-[#0a0a0a]/85"}`}>
      <nav aria-label="Primary navigation" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6">
        <a href="#home" onClick={() => setMenuOpen(false)} className="shrink-0 text-sm font-medium tracking-tight text-zinc-100">Ruchita Godse<span className="text-cyan-300">.</span></a>
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = activeSection === item.href.slice(1);
            return <a key={item.href} href={item.href} aria-current={active ? "location" : undefined} className={`inline-flex min-h-11 items-center text-xs transition-colors hover:text-white ${active ? "text-cyan-200" : "text-zinc-400"}`}>{item.label}</a>;
          })}
        </div>
        <div className="flex items-center gap-5">
          <a href="/Ruchita-Godse-Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-xs text-zinc-300 hover:text-cyan-200">Resume <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
          <button ref={menuButton} type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="mobile-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((current) => !current)} className="inline-flex h-11 w-11 items-center justify-center text-zinc-300 lg:hidden">{menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}</button>
        </div>
      </nav>
      <div id="mobile-navigation" hidden={!menuOpen} className="mx-auto max-w-7xl border-t border-white/10 pb-5 lg:hidden">
        {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} aria-current={activeSection === item.href.slice(1) ? "location" : undefined} className="flex min-h-12 items-center justify-between border-b border-white/5 py-3 text-sm text-zinc-300 hover:text-cyan-200">{item.label}<ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" /></a>)}
      </div>
    </header>
  );
}
