"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, FileText } from "lucide-react";

const recognitionDates = ["Feb 2025", "Sep 2025"];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ResumeRecognitionSection() {
  return (
    <section className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.07),transparent_34%)]" />

      <motion.div
        className="relative mx-auto grid max-w-7xl gap-4 lg:grid-cols-[0.72fr_1.28fr]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.article
          variants={revealUp}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:bg-white/[0.055]"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#101010] text-cyan-200">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
            Recognition
          </p>
          <h2 className="mt-4 text-2xl font-semibold leading-tight text-white">
            Best Contributor of the Month
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {recognitionDates.map((date) => (
              <span
                key={date}
                className="rounded-full border border-white/10 bg-[#101010] px-3 py-1.5 text-sm text-zinc-300"
              >
                {date}
              </span>
            ))}
          </div>
        </motion.article>

        <motion.article
          variants={revealUp}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:bg-white/[0.055] sm:p-8"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          <div className="absolute right-0 top-0 h-56 w-56 translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#101010] text-cyan-200">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
                Resume
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Want the full story?
              </h2>
              <p className="mt-5 text-base leading-8 text-zinc-400">
                Take a deeper look at my experience, education, and technical
                background.
              </p>
            </div>

            <a
              href="/Ruchita-Godse-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group/button inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
            >
              View Resume
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.article>
      </motion.div>
    </section>
  );
}
