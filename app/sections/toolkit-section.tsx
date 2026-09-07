"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Braces,
  CloudCog,
  Code2,
  Database,
  GitBranch,
  Layers3,
  LockKeyhole,
  ServerCog,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { TechIcon, techIconMap, type TechIconName } from "../components/brand-icons";

type StackGroup = {
  title: string;
  icon: LucideIcon;
  tools: string[];
  tone: string;
};

type CoreTool = {
  name: string;
  icon: TechIconName;
  tools: string[];
};

const coreTools: CoreTool[] = [
  { name: "React.js", icon: "react", tools: ["Hooks", "UI", "SPA"] },
  { name: "Next.js", icon: "next", tools: ["SSR", "API", "Vercel"] },
  { name: "TypeScript", icon: "typescript", tools: ["Types", "DX", "Safety"] },
  { name: "Firebase", icon: "firebase", tools: ["Auth", "DB", "Realtime"] },
];

const stackGroups: StackGroup[] = [
  {
    title: "Frontend",
    icon: Code2,
    tools: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "SCSS", "Redux"],
    tone: "from-cyan-300/18 to-cyan-300/[0.035]",
  },
  {
    title: "Backend & APIs",
    icon: ServerCog,
    tools: ["Node.js", "REST APIs", "PHP", "Java"],
    tone: "from-sky-300/16 to-sky-300/[0.035]",
  },
  {
    title: "Data & Auth",
    icon: LockKeyhole,
    tools: ["Firebase", "MySQL", "JWT", "Firebase Auth", "RBAC"],
    tone: "from-violet-300/16 to-violet-300/[0.035]",
  },
  {
    title: "DevOps & Workflow",
    icon: CloudCog,
    tools: ["Docker", "Git", "GitHub", "CI/CD", "Vercel"],
    tone: "from-amber-300/16 to-amber-300/[0.035]",
  },
  {
    title: "Product Integrations",
    icon: Workflow,
    tools: ["WebSockets", "WhatsApp API", "Email Automation", "Razorpay"],
    tone: "from-blue-300/16 to-blue-300/[0.035]",
  },
  {
    title: "AI Workflow",
    icon: Bot,
    tools: ["Codex", "Claude", "Prompt Engineering"],
    tone: "from-fuchsia-300/16 to-fuchsia-300/[0.035]",
  },
];

const architectureNotes = [
  "SSR / SSG",
  "Reusable UI",
  "API workflows",
  "Multi-tenant apps",
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ToolkitSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.06] px-5 py-16 sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.11),transparent_34%),linear-gradient(180deg,#0a0a0a_0%,#071010_52%,#0a0a0a_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:76px_76px] opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
        <motion.div
          className="lg:sticky lg:top-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.38 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.p
            variants={revealUp}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-200/12 bg-cyan-200/[0.055] px-3.5 py-1.5 text-sm font-medium text-cyan-100"
          >
            <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
            Stack
          </motion.p>

          <motion.h2
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Tools I use to build reliable web products.
          </motion.h2>

          <motion.p
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base leading-7 text-zinc-400"
          >
            Frontend-focused, with full-stack production experience.
          </motion.p>

          <motion.div
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-3 sm:grid-cols-2"
          >
            {coreTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="group relative overflow-hidden rounded-lg border border-cyan-200/18 bg-cyan-200/[0.07] p-3.5"
                animate={{ y: [0, index % 2 === 0 ? -4 : 4, 0] }}
                transition={{
                  duration: 5 + index * 0.35,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-70" />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-cyan-50">
                      {tool.name}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cyan-200/70">
                      Core
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-black/30">
                    <TechIcon name={tool.icon} className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tool.tools.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-black/20 px-2 py-1 text-[0.7rem] font-medium text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.a
            href="/Ruchita-Godse-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            variants={revealUp}
            transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#0a0a0a]"
          >
            Full technical stack in resume
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>

        <div className="grid gap-4">
          <motion.div
            className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ staggerChildren: 0.08 }}
          >
            <div className="absolute right-[-5rem] top-[-5rem] h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="relative mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-white">
                  Capabilities Explorer
                </p>
              </div>
              <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
            </div>

            <div className="relative grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {stackGroups.map((group) => {
                const Icon = group.icon;

                return (
                  <motion.article
                    key={group.title}
                    variants={revealUp}
                    whileHover={{ y: -4, borderColor: "rgba(103, 232, 249, 0.28)" }}
                    transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                    className={`group rounded-lg border border-white/10 bg-gradient-to-br ${group.tone} p-3.5`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/30 text-cyan-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.045] px-2.5 py-1 text-xs font-medium text-zinc-300 transition group-hover:border-cyan-200/15"
                        >
                          {techIconMap[tool] ? (
                            <TechIcon name={techIconMap[tool]} className="h-3.5 w-3.5" />
                          ) : null}
                          <span className="truncate">{tool}</span>
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-lg border border-white/10 bg-[#080f11] p-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.08 }}
          >
            <motion.div
              className="absolute inset-0 bg-[linear-gradient(to_right,rgba(103,232,249,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(103,232,249,0.05)_1px,transparent_1px)] bg-[size:46px_46px] opacity-35"
              animate={{ backgroundPosition: ["0px 0px", "46px 46px"] }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            />
            <div className="relative grid gap-4 lg:grid-cols-[0.42fr_1.58fr] lg:items-center">
              <div className="flex items-center gap-3 lg:block">
                <motion.p
                  variants={revealUp}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200"
                >
                  Engineering Shape
                </motion.p>
                <motion.h3
                  variants={revealUp}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base font-semibold text-white lg:mt-2"
                >
                  Product-aware stack.
                </motion.h3>
              </div>

              <motion.div
                className="grid gap-2 sm:grid-cols-4"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06 } },
                }}
              >
                {architectureNotes.map((note, index) => (
                  <motion.div
                    key={note}
                    variants={revealUp}
                    transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-3"
                  >
                    <div className="mb-2 flex items-center gap-2 text-cyan-100">
                      {index % 2 === 0 ? (
                        <Braces className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <GitBranch className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span className="font-[family-name:var(--font-terminal)] text-xs text-cyan-200/80">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-sm leading-5 text-zinc-300">{note}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
