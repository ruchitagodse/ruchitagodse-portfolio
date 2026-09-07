"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { TechIcon, techIconMap } from "../components/brand-icons";

type Experience = {
  role: string;
  company: string;
  timeline: string;
  logoSrc: string;
  logoAlt: string;
  icon: LucideIcon;
  summary: string;
  skills: string[];
};

const experiences: Experience[] = [
  {
    role: "Junior Software Developer",
    company: "Karuyaki Solutions",
    timeline: "April 2025 - Present",
    logoSrc: "/karuyaki-logo.jpg",
    logoAlt: "Karuyaki logo",
    icon: BriefcaseBusiness,
    summary:
      "Building scalable web applications, backend-connected workflows, integrations, and production-ready features.",
    skills: ["React.js", "Next.js", "TypeScript", "Node.js", "Firebase", "CI/CD"],
  },
  {
    role: "Executive Trainee",
    company: "Karuyaki Solutions",
    timeline: "October 2024 - March 2025",
    logoSrc: "/karuyaki-logo.jpg",
    logoAlt: "Karuyaki logo",
    icon: Rocket,
    summary:
      "Worked on HRMS modules, reusable components, backend APIs, user management, and realtime workflows.",
    skills: ["HRMS", "RBAC", "APIs", "Realtime", "Testing", "Deployment"],
  },
  {
    role: "Intern",
    company: "UJust Connect",
    timeline: "July 2024 - September 2024",
    logoSrc: "/ujustconnect-logo.png",
    logoAlt: "UJustConnect logo",
    icon: GraduationCap,
    summary:
      "Contributed to referral, onboarding, meetings, subscriptions, wallet, rewards, and engagement features.",
    skills: ["Referrals", "Events", "Payments", "Wallet", "Rewards", "Community"],
  },
];

const revealUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_35%,rgba(34,211,238,0.08),transparent_30%),linear-gradient(180deg,#0a0a0a_0%,#071010_48%,#0a0a0a_100%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <div className="max-w-3xl">
            <motion.p
              variants={revealUp}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200"
            >
              Experience
            </motion.p>
            <motion.h2
              variants={revealUp}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl"
            >
              Professional experience
            </motion.h2>
            <motion.p
              variants={revealUp}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-2xl text-base leading-7 text-zinc-400"
            >
              Roles where I worked on frontend interfaces, backend-connected
              features, HRMS modules, business workflows, and production
              support.
            </motion.p>
          </div>

          <motion.a
            href="/Ruchita-Godse-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            variants={revealUp}
            transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#0a0a0a]"
          >
            Full experience in resume
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-4 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.article
                key={`${experience.role}-${experience.timeline}`}
                variants={revealUp}
                whileHover={{ y: -5, borderColor: "rgba(103, 232, 249, 0.28)" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/55 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="absolute right-[-4rem] top-[-4rem] h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />

                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-cyan-200/18 bg-white p-1.5 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                      <Image
                        src={experience.logoSrc}
                        alt={experience.logoAlt}
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-500">
                        {experience.company}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold leading-tight text-white sm:text-xl">
                        {experience.role}
                      </h3>
                    </div>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/30 text-cyan-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="relative mt-6 flex flex-wrap items-center gap-3">
                  <span className="font-[family-name:var(--font-terminal)] text-xs text-cyan-200">
                    0{index + 1}
                  </span>
                  <span className="h-px min-w-12 flex-1 bg-white/10" />
                  <span className="text-sm font-medium text-zinc-400">
                    {experience.timeline}
                  </span>
                </div>

                <p className="relative mt-5 text-sm leading-7 text-zinc-400">
                  {experience.summary}
                </p>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-[#101010] px-3 py-1.5 text-xs font-medium text-zinc-300 transition group-hover:border-cyan-200/15"
                    >
                      {techIconMap[skill] ? (
                        <TechIcon name={techIconMap[skill]} className="h-3.5 w-3.5" />
                      ) : null}
                      <span className="truncate">{skill}</span>
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
