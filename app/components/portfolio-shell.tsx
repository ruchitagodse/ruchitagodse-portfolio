"use client";

import Lenis from "lenis";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { BootLoader } from "./boot-loader";
import { SiteNavbar } from "./site-navbar";
import { HeroSection } from "../sections/hero-section";
import { ProofSection } from "../sections/proof-section";
import { WhatIBuildSection } from "../sections/what-i-build-section";
import { ExperienceSection } from "../sections/experience-section";
import { ProjectsSection } from "../sections/projects-section";
import { HowIWorkSection } from "../sections/how-i-work-section";
import { ToolkitSection } from "../sections/toolkit-section";
import { ResumeRecognitionSection } from "../sections/resume-recognition-section";
import { ContactSection } from "../sections/contact-section";

const bootStorageKey = "ruchita-portfolio-booted-v2";

export function PortfolioShell() {
  const [loaderVisible, setLoaderVisible] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 24, mass: 0.4 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 24, mass: 0.4 });

  const completeBoot = useCallback(() => {
    setLoaderVisible(false);
    window.setTimeout(() => setHeroReady(true), 180);
  }, []);

  useEffect(() => {
    const hasBooted = sessionStorage.getItem(bootStorageKey) === "true";

    if (hasBooted) {
      const readyDelay = window.setTimeout(() => {
        setHeroReady(true);
      }, 0);

      return () => window.clearTimeout(readyDelay);
    }

    const loaderDelay = window.setTimeout(() => {
      setLoaderVisible(true);
    }, 0);

    return () => {
      window.clearTimeout(loaderDelay);
    };
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
    });

    let frame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "contact",
        "experience",
        "skills",
        "approach",
        "projects",
        "about",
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

  useEffect(() => {
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const onPointerMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [mouseX, mouseY]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a0a0a] text-white">
      <motion.div
        className="pointer-events-none fixed z-10 hidden h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl md:block"
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      <SiteNavbar
        ready={heroReady}
        scrolled={scrolled}
        activeSection={activeSection}
      />

      <motion.div
        initial={false}
        animate={
          heroReady
            ? { opacity: 1, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, scale: 0.98, filter: "blur(6px)" }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroSection ready={heroReady} />
        <ProofSection />
        <WhatIBuildSection />
        <ProjectsSection />
        <HowIWorkSection />
        <ToolkitSection />
        <ExperienceSection />
        <ResumeRecognitionSection />
        <ContactSection />
      </motion.div>

      <BootLoader show={loaderVisible} onComplete={completeBoot} />
    </main>
  );
}
