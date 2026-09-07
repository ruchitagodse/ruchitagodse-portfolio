"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  SquareCode,
  UsersRound,
} from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  TechIcon,
  techIconMap,
} from "../components/brand-icons";

const stack = ["React.js", "Next.js", "TypeScript", "Node.js"];
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ruchitagodse",
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ruchitagodse/",
    icon: LinkedInIcon,
  },
  {
    label: "Email",
    href: "mailto:ruchitagodse217@gmail.com",
    icon: Mail,
  },
  {
    label: "Resume",
    href: "/Ruchita-Godse-Resume.pdf",
    icon: Download,
  },
];

const metrics = [
  {
    value: "1+",
    label: "Years Experience",
    icon: BriefcaseBusiness,
  },
  {
    value: "2",
    label: "Major Projects",
    icon: SquareCode,
  },
  {
    value: "600+",
    label: "Users Supported",
    icon: UsersRound,
  },
  {
    value: "Always",
    label: "Learning",
    icon: CheckCircle2,
  },
];

const codeLines = [
  "export default function Home() {",
  "  return (",
  "    <main className=\"product\">",
  "      <Ideas into=\"impact\" />",
  "      <Build quality=\"reliable\" />",
  "    </main>",
  "  );",
  "}",
];

const revealUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const headlineLines = ["I build digital", "products that", "make an impact."];

type HeroSectionProps = {
  ready: boolean;
};

export function HeroSection({ ready }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-8 pt-24 sm:px-8 sm:pb-5 sm:pt-24 lg:px-12"
    >
      <div className="absolute inset-0 overflow-hidden bg-[#061010]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_42%,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_72%_34%,rgba(34,211,238,0.16),transparent_34%),linear-gradient(115deg,#071414_0%,#05070d_50%,#071016_100%)]" />
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:76px_76px] opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]"
          animate={{ backgroundPosition: ["0px 0px", "76px 76px"] }}
          transition={{ duration: 26, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          className="absolute left-0 top-1/3 h-px w-full bg-gradient-to-r from-transparent via-cyan-200/30 to-transparent"
          animate={{ x: ["-100%", "100%"], opacity: [0, 0.7, 0] }}
          transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, repeatDelay: 4 }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 xl:gap-4">
        <motion.div
          className="relative z-10 max-w-2xl"
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.11, delayChildren: 0.12 }}
        >
          <motion.div
            variants={revealUp}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200/12 bg-cyan-200/[0.055] px-3.5 py-1.5 text-sm font-medium text-zinc-200 shadow-[0_0_28px_rgba(34,211,238,0.12)] backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
            Full Stack Developer
          </motion.div>

          <motion.h1
            className="max-w-3xl text-[2.65rem] font-semibold leading-[1.05] tracking-normal text-white min-[390px]:text-5xl sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.65rem]"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.11 } },
            }}
          >
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${
                    index === 2
                      ? "bg-gradient-to-r from-cyan-200 via-cyan-300 to-white bg-clip-text text-transparent"
                      : ""
                  }`}
                  variants={{
                    hidden: { opacity: 0, y: 58 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={revealUp}
            transition={{
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.12,
            }}
            className="mt-5 max-w-xl text-base leading-7 text-zinc-300"
          >
            I&apos;m Ruchita, a Full Stack Developer who loves turning ideas
            into real-world applications, from modern interfaces to scalable
            backend systems.
          </motion.p>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="mt-7 flex flex-col gap-3 min-[520px]:flex-row min-[520px]:flex-wrap"
          >
            <motion.a
              href="#projects"
              variants={revealUp}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 text-sm font-semibold text-zinc-950 shadow-[0_0_34px_rgba(34,211,238,0.28)] transition duration-300 hover:bg-cyan-200 hover:shadow-[0_0_44px_rgba(34,211,238,0.38)] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#061010] min-[520px]:flex-none"
            >
              Explore My Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#contact"
              variants={revealUp}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex h-11 items-center justify-center rounded-full border border-cyan-200/25 bg-white/[0.04] px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur transition duration-300 hover:border-cyan-200/45 hover:bg-white/[0.075] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#061010] min-[520px]:flex-none"
            >
              Let&apos;s Talk
            </motion.a>
            <motion.span
              variants={revealUp}
              transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 text-sm font-medium text-emerald-200 backdrop-blur min-[520px]:flex-none"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.8)]" />
              Available for new roles
            </motion.span>
          </motion.div>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="mt-5 flex flex-wrap items-center gap-4 text-zinc-400"
            aria-label="Contact links"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={
                    item.href.startsWith("http") || item.href.endsWith(".pdf")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("http") || item.href.endsWith(".pdf")
                      ? "noreferrer"
                      : undefined
                  }
                  variants={revealUp}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="group inline-flex items-center gap-2 text-sm transition hover:text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#061010]"
                >
                  <Icon
                    className="h-4 w-4 transition group-hover:text-cyan-200"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{item.label}</span>
                </motion.a>
              );
            })}
            <span className="h-4 w-px bg-white/10" />
            <motion.span
              variants={revealUp}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 text-sm"
            >
              <MapPin className="h-4 w-4 text-cyan-200" aria-hidden="true" />
              Based in Mumbai, India
            </motion.span>
          </motion.div>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.055 } },
            }}
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
            aria-label="Portfolio metrics"
          >
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={metric.label}
                  variants={revealUp}
                  whileHover={{ y: -4, borderColor: "rgba(103, 232, 249, 0.28)" }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-10 w-8 rotate-12 bg-cyan-100/10 blur-sm transition-transform duration-700 group-hover:translate-x-36" />
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-2xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <Icon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xs leading-5 text-zinc-400">
                    {metric.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-0 mx-auto hidden min-h-[30rem] w-full max-w-[38rem] items-center justify-center lg:flex"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.96, y: 18 }
          }
          transition={{
            duration: 0.95,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.72,
          }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-0 rounded-full border border-cyan-200/10 bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_58%)] blur-sm"
            animate={{ scale: [1, 1.025, 1], opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 6.8, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.div
            className="absolute left-5 top-12 z-20 rotate-[-9deg] rounded-xl border border-cyan-200/15 bg-[#102225]/80 px-4 py-3 text-sm font-medium text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur"
            animate={{ y: [0, -8, 0], rotate: [-9, -7, -9] }}
            transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
          >
            <TechIcon name={techIconMap.React} className="mr-2 inline h-4 w-4 align-[-0.125em]" />
            <span className="text-cyan-200">React</span>
          </motion.div>
          <motion.div
            className="absolute right-4 top-16 z-20 rotate-[8deg] rounded-xl border border-cyan-200/15 bg-[#102225]/80 px-4 py-3 text-sm font-medium text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur"
            animate={{ y: [0, 7, 0], rotate: [8, 6, 8] }}
            transition={{ duration: 6.2, ease: "easeInOut", repeat: Infinity }}
          >
            <TechIcon name={techIconMap["Next.js"]} className="mr-2 inline h-4 w-4 align-[-0.125em]" />
            Next.js
          </motion.div>
          <motion.div
            className="absolute right-1 top-52 z-20 rotate-[-3deg] rounded-xl border border-cyan-200/15 bg-[#102225]/80 px-4 py-3 text-sm font-medium text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur"
            animate={{ y: [0, -6, 0], rotate: [-3, -5, -3] }}
            transition={{ duration: 5.9, ease: "easeInOut", repeat: Infinity, delay: 0.3 }}
          >
            <TechIcon name={techIconMap.TypeScript} className="mr-2 inline h-4 w-4 align-[-0.125em]" />
            TypeScript
          </motion.div>
          <motion.div
            className="absolute bottom-24 left-10 z-20 rotate-[3deg] rounded-xl border border-cyan-200/15 bg-[#102225]/80 px-4 py-3 text-sm font-medium text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur"
            animate={{ y: [0, 6, 0], rotate: [3, 5, 3] }}
            transition={{ duration: 6.4, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
          >
            <TechIcon name={techIconMap["Node.js"]} className="mr-2 inline h-4 w-4 align-[-0.125em]" />
            Node.js
          </motion.div>
          <motion.div
            className="absolute bottom-[4.5rem] right-4 z-20 rotate-[5deg] rounded-xl border border-cyan-200/15 bg-[#102225]/80 px-4 py-3 text-sm font-medium text-zinc-200 shadow-2xl shadow-black/30 backdrop-blur"
            animate={{ y: [0, -7, 0], rotate: [5, 3, 5] }}
            transition={{ duration: 5.7, ease: "easeInOut", repeat: Infinity, delay: 0.2 }}
          >
            <TechIcon name={techIconMap.Firebase} className="mr-2 inline h-4 w-4 align-[-0.125em]" />
            Firebase
          </motion.div>

          <div className="absolute left-0 top-40 font-[family-name:var(--font-terminal)] text-sm leading-7 text-zinc-400">
            <p>&quot;Build</p>
            <p>Learn</p>
            <p>Improve</p>
            <p>Repeat&quot;</p>
          </div>

          <div className="relative z-10 mt-8 w-[31rem] origin-bottom rotate-[4deg] rounded-[1.35rem] border border-white/10 bg-[#0e1518] p-3 shadow-[0_42px_110px_rgba(0,0,0,0.55),0_0_60px_rgba(34,211,238,0.12)]">
            <div className="absolute -inset-1 rounded-[1.6rem] bg-cyan-300/10 blur-xl" />
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080d10]">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                </div>
                <motion.span
                  className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                  animate={{
                    boxShadow: [
                      "0 0 0 rgba(52, 211, 153, 0)",
                      "0 0 22px rgba(52, 211, 153, 0.22)",
                      "0 0 0 rgba(52, 211, 153, 0)",
                    ],
                  }}
                  transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
                >
                  Live preview
                </motion.span>
              </div>

              <div className="grid min-h-[17.5rem] grid-cols-[8.25rem_1fr]">
                <div className="border-r border-white/10 bg-white/[0.025] p-4 font-[family-name:var(--font-terminal)] text-xs text-zinc-500">
                  {["my-app", "app", "components", "api", "pages", "styles", "README.md"].map(
                    (file) => (
                      <div key={file} className="mb-3 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-200/70" />
                        {file}
                      </div>
                    ),
                  )}
                </div>

                <div className="relative overflow-hidden p-4 font-[family-name:var(--font-terminal)] text-xs leading-6">
                  <motion.div
                    className="pointer-events-none absolute left-3 right-3 h-7 rounded-md bg-cyan-200/[0.045]"
                    animate={{ y: [42, 90, 114, 138, 66, 42], opacity: [0.15, 0.55, 0.45, 0.3, 0.5, 0.15] }}
                    transition={{ duration: 6.8, ease: "easeInOut", repeat: Infinity }}
                  />
                  <div className="mb-4 flex items-center gap-2 text-zinc-500">
                    <span className="rounded bg-white/[0.06] px-2 py-1 text-cyan-100">
                      page.tsx
                    </span>
                    <span>portfolio runtime</span>
                  </div>
                  {codeLines.map((line, index) => (
                    <p key={line} className="grid grid-cols-[1.5rem_1fr] gap-3">
                      <span className="select-none text-zinc-700">{index + 1}</span>
                      <span
                        className={
                          line.includes("Ideas") || line.includes("Build")
                            ? "text-cyan-200"
                            : line.includes("export") || line.includes("return")
                              ? "text-fuchsia-200"
                              : "text-zinc-300"
                        }
                      >
                        {line}
                      </span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-20 h-20 w-28 rounded-b-3xl rounded-t-md border border-white/10 bg-[#101719] shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <div className="mx-auto mt-3 h-4 w-20 rounded-full border border-cyan-200/20" />
            <p className="mt-5 text-center text-xs font-medium leading-4 text-zinc-500">
              Good Code
              <br />
              Better Products
            </p>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
