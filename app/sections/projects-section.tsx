"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  CalendarDays,
  CreditCard,
  DatabaseZap,
  Layers3,
  Link2,
  LockKeyhole,
  Network,
  PanelTop,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { GitHubIcon, TechIcon, techIconMap } from "../components/brand-icons";

type ProjectLink = {
  label: string;
  href?: string;
};

type CaseStudy = {
  problem: string;
  built: string;
  functionality: string[];
  approach: string;
  challenges: string;
  outcome: string;
  technologies: string[];
};

type Project = {
  name: string;
  shortDescription: string;
  impact?: string;
  features: string[];
  tech: string[];
  icon: LucideIcon;
  accentIcon: LucideIcon;
  links: ProjectLink[];
  caseStudy: CaseStudy;
};

const projects: Project[] = [
  {
    name: "Multi-Tenant HRMS Platform",
    shortDescription:
      "A multi-tenant HR platform built to bring everyday HR operations into one place.",
    features: [
      "Attendance",
      "Leave Management",
      "Employee Management",
      "Salary",
      "Policies",
      "Project Tracking",
      "RBAC",
      "Real-Time Updates",
    ],
    tech: ["Next.js", "Firebase", "SCSS", "Docker"],
    icon: PanelTop,
    accentIcon: ShieldCheck,
    links: [{ label: "GitHub Repo", href: "https://github.com/ruchitagodse/MultiTenantHRMS" }],
    caseStudy: {
      problem:
        "HR teams needed a centralized way to manage daily operations across organizations while keeping access and data separated.",
      built:
        "A multi-tenant HRMS platform with organization-level RBAC, isolated company workflows, attendance, leave, salary, policy, employee record, project-tracking, authentication, realtime updates, and Jira-integrated task management modules.",
      functionality: [
        "Multi-tenant organization architecture",
        "Attendance, leave, salary, policy, and employee workflows",
        "Project tracking and Jira integration",
        "Authentication, RBAC, and real-time updates",
        "Automated HR workflows",
      ],
      approach:
        "Built with Next.js, Firebase, SCSS, Jira integration, and Docker-based deployment readiness so the application could support structured HR workflows across multiple teams.",
      challenges:
        "Editable placeholder: add specific challenges such as tenant isolation, access rules, realtime synchronization, or HR workflow complexity.",
      outcome:
        "Successfully deployed and adopted across multiple teams, helping streamline daily HR operations and project coordination.",
      technologies: ["Next.js", "Firebase", "SCSS", "Docker", "Jira Integration"],
    },
  },
  {
    name: "Centralized Business Networking & Event Platform",
    shortDescription:
      "A business networking platform connecting referrals, events, subscriptions, communication, rewards, and community engagement in one ecosystem.",
    impact: "600+ users",
    features: [
      "Networking",
      "Referrals",
      "Events",
      "Subscriptions",
      "Payments",
      "Rewards",
      "Community",
      "Analytics",
    ],
    tech: ["Next.js", "Firebase", "Tailwind CSS"],
    icon: Network,
    accentIcon: CreditCard,
    links: [{ label: "GitHub Repo", href: "https://github.com/ruchitagodse/UJB" }],
    caseStudy: {
      problem:
        "Business communities needed one place to manage referrals, networking, events, payments, rewards, communication, and member engagement.",
      built:
        "A centralized business networking and event platform with referral management, invoice generation, wallet calculations, subscriptions, rewards, meetings, events, automated communication, Instagram-style content posting, community interaction, notifications, and analytics dashboards.",
      functionality: [
        "Referral management and business networking",
        "Meeting scheduling and networking events",
        "Subscriptions, invoice generation, payments, and wallet calculations",
        "Points and rewards redemption",
        "Content posting, community interaction, notifications, and analytics",
      ],
      approach:
        "Built with Next.js, Firebase, and Tailwind CSS to support member workflows across networking, payments, rewards, content, and analytics.",
      challenges:
        "Editable placeholder: add specific challenges such as reward logic, event workflows, payment states, notifications, or scaling community features.",
      outcome:
        "Scaled the platform to support 600+ users across business networking and community engagement workflows.",
      technologies: ["Next.js", "Firebase", "Tailwind CSS"],
    },
  },
];

const projectStats = [
  { label: "Verified Projects", value: "02" },
  { label: "Users Supported", value: "600+" },
  { label: "Primary Stack", value: "Next.js" },
];

const visualIcons = [Layers3, LockKeyhole, CalendarDays, DatabaseZap, UsersRound, Boxes];
const systemMapNodes = {
  hrms: ["Auth", "HRMS", "Jira", "Reports"],
  network: ["Members", "Wallet", "Events", "Analytics"],
};

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const AccentIcon = project.accentIcon;
  const nodes = project.name.includes("HRMS")
    ? systemMapNodes.hrms
    : systemMapNodes.network;

  return (
    <div className="relative min-h-[13.5rem] overflow-hidden rounded-lg border border-white/10 bg-[#080f11] p-3.5">
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(103,232,249,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(103,232,249,0.06)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40"
        animate={{ backgroundPosition: ["0px 0px", "42px 42px"] }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      />
      <div className="absolute right-[-4rem] top-[-5rem] h-56 w-56 rounded-full bg-cyan-300/15 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.75)]" />
        </div>
        <span className="rounded-full border border-cyan-200/15 bg-cyan-200/10 px-3 py-1 text-xs font-medium text-cyan-100">
          Production flow
        </span>
      </div>

      <div className="relative mt-5 grid gap-3 sm:grid-cols-[0.88fr_1.12fr]">
        <div className="space-y-2">
          {project.features.slice(0, 3).map((feature, featureIndex) => {
            const Icon = visualIcons[featureIndex % visualIcons.length];

            return (
              <motion.div
                key={feature}
                className="flex min-w-0 items-center gap-2 rounded-md border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-medium text-zinc-300"
                animate={{ x: [0, featureIndex % 2 === 0 ? 4 : -3, 0] }}
                transition={{
                  duration: 4.5 + featureIndex * 0.35,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                <Icon className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
                  <span className="min-w-0 truncate">{feature}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="relative rounded-lg border border-white/10 bg-black/30 p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              System Map
            </p>
            <AccentIcon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
          </div>

          <div className="relative h-28 min-w-0">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 220 112"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M42 38 C82 18 118 18 162 36"
                stroke="url(#system-line-a)"
                strokeWidth="1"
                strokeDasharray="5 7"
                animate={{ pathLength: [0.25, 1, 0.25], opacity: [0.25, 0.85, 0.25] }}
                transition={{ duration: 4.4, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.path
                d="M56 78 C92 58 126 58 178 78"
                stroke="url(#system-line-b)"
                strokeWidth="1"
                strokeDasharray="5 7"
                animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.2, 0.78, 0.2] }}
                transition={{
                  duration: 5,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              />
              <defs>
                <linearGradient id="system-line-a" x1="42" y1="38" x2="162" y2="36">
                  <stop stopColor="#67e8f9" stopOpacity="0.12" />
                  <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#67e8f9" stopOpacity="0.12" />
                </linearGradient>
                <linearGradient id="system-line-b" x1="56" y1="78" x2="178" y2="78">
                  <stop stopColor="#67e8f9" stopOpacity="0.12" />
                  <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#67e8f9" stopOpacity="0.12" />
                </linearGradient>
              </defs>
            </svg>

            {nodes.map((node, nodeIndex) => {
              const Icon = visualIcons[nodeIndex % visualIcons.length];

              return (
              <motion.span
                key={node}
                className={`absolute inline-flex items-center gap-1.5 rounded-lg border border-cyan-200/20 bg-[#0b181a]/95 px-2 py-1.5 text-[0.68rem] font-semibold text-cyan-50 shadow-[0_0_24px_rgba(34,211,238,0.12)] backdrop-blur ${
                  nodeIndex === 0
                    ? "left-0 top-3"
                    : nodeIndex === 1
                      ? "right-2 top-0"
                      : nodeIndex === 2
                        ? "left-7 bottom-1"
                        : "right-0 bottom-5"
                }`}
                animate={{ scale: [1, 1.06, 1], opacity: [0.72, 1, 0.72] }}
                transition={{
                  duration: 3.8 + nodeIndex * 0.45,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                <Icon className="h-3 w-3 text-cyan-200" aria-hidden="true" />
                {node}
              </motion.span>
              );
            })}

            <motion.span
              className="absolute left-10 right-12 top-16 h-px bg-gradient-to-r from-cyan-200/20 via-cyan-200/80 to-cyan-200/20"
              animate={{ opacity: [0.25, 0.9, 0.25], scaleX: [0.9, 1, 0.9] }}
              transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.span
              className="absolute bottom-12 left-16 right-4 h-px rotate-[-18deg] bg-gradient-to-r from-cyan-200/10 via-cyan-200/70 to-cyan-200/10"
              animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.86, 1, 0.86] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!activeProject) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <section
        id="projects"
        className="relative overflow-hidden border-t border-white/[0.06] px-5 py-16 sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(34,211,238,0.12),transparent_30%),linear-gradient(180deg,#0a0a0a_0%,#071010_48%,#0a0a0a_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:84px_84px] opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_76%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.62fr_1.38fr] lg:gap-10">
        <motion.div
          className="lg:sticky lg:top-28 lg:self-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.p
            variants={revealUp}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-200/12 bg-cyan-200/[0.055] px-3.5 py-1.5 text-sm font-medium text-cyan-100"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Selected Work
          </motion.p>

          <motion.h2
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Selected product work.
          </motion.h2>

          <motion.p
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-md text-base leading-7 text-zinc-400"
          >
            Real platforms across HRMS, business networking, payments,
            automation, and production workflows.
          </motion.p>

          <motion.div
            variants={revealUp}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1"
          >
            {projectStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-3.5"
              >
                <p className="text-xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="grid min-w-0 gap-4 xl:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.name}
                variants={revealUp}
                transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-200/28 hover:bg-white/[0.055] sm:p-5"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/55 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl transition duration-500 group-hover:bg-cyan-300/14" />

                <div className="relative grid gap-5">
                  <ProjectVisual project={project} index={index} />

                  <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-200/15 bg-cyan-200/10 text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      {project.impact ? (
                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                          {project.impact}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold leading-tight text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.features.slice(0, 6).map((feature) => (
                        <span
                          key={feature}
                          className="rounded-full border border-white/10 bg-[#101010] px-2.5 py-1 text-xs text-zinc-300 transition group-hover:border-cyan-200/15"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-2.5 py-1 text-xs font-semibold text-cyan-100"
                        >
                          {techIconMap[tech] ? (
                            <TechIcon name={techIconMap[tech]} className="h-3.5 w-3.5" />
                          ) : null}
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-col gap-3 pt-5 min-[520px]:flex-row">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group/button inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-zinc-950 transition duration-300 hover:bg-cyan-100 hover:shadow-[0_0_28px_rgba(34,211,238,0.2)] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                      >
                        View Case Study
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      {project.links.map((link) =>
                        link.href ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-sm font-semibold text-white transition duration-300 hover:border-cyan-200/25 hover:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                          >
                            {link.label.includes("GitHub") ? (
                              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Link2 className="h-4 w-4" aria-hidden="true" />
                            )}
                            {link.label}
                          </a>
                        ) : null,
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      </section>

      {isMounted
        ? createPortal(
            <AnimatePresence>
              {activeProject ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/72 px-4 py-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="max-h-[calc(100vh-3rem)] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 shadow-2xl shadow-black/40 [scrollbar-color:rgba(103,232,249,0.45)_rgba(255,255,255,0.08)] [scrollbar-width:thin] sm:p-7"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
                    Case Study
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl"
                  >
                    {activeProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.09] hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0d0d0d]"
                  aria-label="Close case study"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  ["Problem", activeProject.caseStudy.problem],
                  ["What I Built", activeProject.caseStudy.built],
                  ["Technical Approach", activeProject.caseStudy.approach],
                  ["Challenges", activeProject.caseStudy.challenges],
                  ["Outcome", activeProject.caseStudy.outcome],
                ].map(([title, body]) => (
                  <div
                    key={title}
                    className="rounded-lg border border-white/10 bg-white/[0.035] p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
                      {title}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {body}
                    </p>
                  </div>
                ))}

                <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
                    Key Functionality
                  </p>
                  <ul className="mt-3 grid gap-2 text-sm leading-6 text-zinc-400">
                    {activeProject.caseStudy.functionality.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101010] px-3 py-1.5 text-xs text-zinc-300"
                  >
                    {techIconMap[tech] ? (
                      <TechIcon name={techIconMap[tech]} className="h-3.5 w-3.5" />
                    ) : null}
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
