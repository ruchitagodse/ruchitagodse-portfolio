"use client";

import { motion } from "framer-motion";
import { Bug, Component, Search, Wrench } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "I start by understanding the product, users, and actual problem we're solving.",
    icon: Search,
  },
  {
    number: "02",
    title: "Structure",
    description:
      "I break complex requirements into clear components, workflows, and scalable architecture.",
    icon: Component,
  },
  {
    number: "03",
    title: "Build",
    description:
      "I focus on reusable code, responsive interfaces, reliable integrations, and maintainable systems.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Improve",
    description:
      "I test, debug, monitor, and continuously improve the product after it goes live.",
    icon: Bug,
  },
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function HowIWorkSection() {
  return (
    <section
      id="approach"
      className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(34,211,238,0.075),transparent_34%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.p
            variants={revealUp}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200"
          >
            How I Work
          </motion.p>
          <motion.h2
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-5xl"
          >
            How I approach building
          </motion.h2>
        </motion.div>

        <motion.div
          className="relative mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          transition={{ staggerChildren: 0.08 }}
        >
          <div className="pointer-events-none absolute left-8 right-8 top-14 hidden h-px bg-gradient-to-r from-transparent via-cyan-200/25 to-transparent xl:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.title}
                variants={revealUp}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                className="group relative min-h-72 overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:bg-white/[0.055]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#101010] text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-[family-name:var(--font-terminal)] text-xs text-zinc-600">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
