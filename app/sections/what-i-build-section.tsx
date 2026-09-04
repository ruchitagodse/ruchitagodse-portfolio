"use client";

import { motion } from "framer-motion";
import { Blocks, MonitorSmartphone, RadioTower, Workflow } from "lucide-react";

const buildItems = [
  {
    number: "01",
    title: "Product Interfaces",
    description:
      "Responsive, polished interfaces that feel intuitive and work beautifully across devices.",
    icon: MonitorSmartphone,
  },
  {
    number: "02",
    title: "Scalable Applications",
    description:
      "Modern web applications designed with reusable components and maintainable architecture.",
    icon: Blocks,
  },
  {
    number: "03",
    title: "Real-Time Experiences",
    description:
      "Applications involving live updates, communication, notifications, and real-time workflows.",
    icon: RadioTower,
  },
  {
    number: "04",
    title: "Business Platforms",
    description:
      "Complex platforms that bring workflows, users, payments, analytics, and automation together.",
    icon: Workflow,
  },
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function WhatIBuildSection() {
  return (
    <section className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_8%,rgba(34,211,238,0.07),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="max-w-3xl"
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
            What I Build
          </motion.p>
          <motion.h2
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-5xl"
          >
            Thoughtful web products with clean interfaces and reliable systems.
          </motion.h2>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.08 }}
        >
          {buildItems.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                variants={revealUp}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                className="group relative min-h-72 overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:bg-white/[0.055]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101010] text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-[family-name:var(--font-terminal)] text-xs text-zinc-600">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
