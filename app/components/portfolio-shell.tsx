"use client";

import { useEffect, useState } from "react";
import { SiteNavbar } from "./site-navbar";

export function PortfolioShell() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "contact",
        "experience",
        "skills",
        "approach",
        "about",
        "projects",
        "home",
      ];
      const current =
        sections.find((section) => {
          const element = document.getElementById(section);

          if (!element) {
            return false;
          }

          return element.getBoundingClientRect().top <= 120;
        }) ?? "home";

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <SiteNavbar scrolled={scrolled} activeSection={activeSection} />;
}
