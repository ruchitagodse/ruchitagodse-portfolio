"use client";

import { useEffect, useState } from "react";
import { SiteNavbar } from "./site-navbar";

export function PortfolioShell() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const visible = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      const current = sections.findLast((section) => visible.has(section.id));
      if (current) setActiveSection(current.id);
    }, { rootMargin: "-80px 0px -60% 0px" });

    for (const section of sections) observer.observe(section);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <SiteNavbar scrolled={scrolled} activeSection={activeSection} />;
}
