"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Globe2,
  Mail,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon } from "../components/brand-icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const footerLinks = [
  { label: "GitHub", href: "https://github.com/ruchitagodse", icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ruchitagodse/", icon: LinkedInIcon },
  { label: "Email", href: "mailto:ruchitagodse217@gmail.com", icon: Mail },
  { label: "Portfolio", href: "https://ruchitagodse-portfolio.vercel.app/", icon: Globe2 },
  {
    label: "Resume",
    href: "/Ruchita-Godse-Resume.pdf",
    icon: Download,
  },
];

const floatingLinks: { label: string; icon: IconComponent; delay: number }[] = [
  { label: "GitHub", icon: GitHubIcon, delay: 0 },
  { label: "LinkedIn", icon: LinkedInIcon, delay: 0.25 },
  { label: "Email", icon: Mail, delay: 0.5 },
  { label: "Resume", icon: Download, delay: 0.75 },
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.09),transparent_35%)]" />

      <motion.div
        className="relative mx-auto max-w-5xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] px-5 py-11 text-center shadow-[0_30px_110px_rgba(0,0,0,0.18)] sm:px-10 sm:py-16 lg:px-14">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {floatingLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  className={`absolute hidden h-11 w-11 items-center justify-center rounded-full border border-cyan-200/12 bg-cyan-200/[0.055] text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.1)] backdrop-blur md:flex ${
                    index === 0
                      ? "left-10 top-14"
                      : index === 1
                        ? "right-14 top-20"
                        : index === 2
                          ? "bottom-16 left-20"
                          : "bottom-20 right-24"
                  }`}
                  animate={{ y: [0, -9, 0], opacity: [0.55, 0.95, 0.55] }}
                  transition={{
                    duration: 5.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    delay: item.delay,
                  }}
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </motion.div>
              );
            })}
          </div>

          <div className="relative">
            <motion.div
              variants={revealUp}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-2 text-sm font-medium text-emerald-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.8)]" />
              Open to thoughtful products and teams
            </motion.div>

            <motion.h2
              variants={revealUp}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-7 max-w-3xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl"
            >
              Have an idea worth building?
            </motion.h2>

            <motion.p
              variants={revealUp}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg"
            >
              Whether you&apos;re hiring, collaborating, or simply want to talk
              about technology, I&apos;d love to hear from you.
            </motion.p>

            <motion.div
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
              className="mt-9 flex flex-col justify-center gap-3 min-[520px]:flex-row"
            >
              <motion.a
                href="mailto:ruchitagodse217@gmail.com"
                variants={revealUp}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] min-[520px]:flex-none"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Me a Message
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>
              <motion.a
                href="/Ruchita-Godse-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                variants={revealUp}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.045] px-5 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/[0.075] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] min-[520px]:flex-none"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </motion.a>
            </motion.div>

            <motion.div
              variants={revealUp}
              transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 text-sm font-medium text-zinc-300"
            >
              ruchitagodse217@gmail.com
            </motion.div>
          </div>
        </div>

        <motion.footer
          className="flex flex-col gap-6 border-t border-white/[0.06] py-7 text-sm text-zinc-500 lg:flex-row lg:items-center lg:justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="max-w-sm">
            <p className="font-semibold text-white">Ruchita Godse</p>
            <p className="mt-1 text-zinc-400">React & Next.js Developer</p>
            <a
              href="https://ruchitagodse-portfolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-zinc-500 transition hover:text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#0a0a0a]"
            >
              <Globe2 className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
              ruchitagodse-portfolio.vercel.app
            </a>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            {footerLinks.map((link) => {
              const Icon = link.icon;

              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href.startsWith("http") || link.href.endsWith(".pdf")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    link.href.startsWith("http") || link.href.endsWith(".pdf")
                      ? "noreferrer"
                      : undefined
                  }
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 text-sm font-medium text-zinc-300 transition hover:border-cyan-200/25 hover:bg-cyan-200/[0.045] hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                >
                  <Icon className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
                  {link.label}
                </motion.a>
              );
            })}
          </div>
        </motion.footer>
      </motion.div>
    </section>
  );
}
