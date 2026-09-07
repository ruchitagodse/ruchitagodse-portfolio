"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Download,
  MapPin,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

const profileTags = ["Mumbai based", "1+ yrs exp", "Open to opportunities"];

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function ProofSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.08),transparent_34%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <div className="lg:sticky lg:top-28">
            <motion.p
              variants={sectionReveal}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200"
            >
              About
            </motion.p>
            <motion.h2
              variants={sectionReveal}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl lg:text-5xl"
            >
              A little about me
            </motion.h2>
            <motion.p
              variants={sectionReveal}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-sm text-base leading-7 text-zinc-500"
            >
              Focused on polished interfaces, reliable systems, and products
              that are easy to use.
            </motion.p>
          </div>

          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <motion.aside
              variants={sectionReveal}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="absolute right-[-4rem] top-[-4rem] h-40 w-40 rounded-full bg-cyan-300/12 blur-3xl" />

              <div className="relative flex items-start gap-5">
                <motion.div
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-cyan-200/20 bg-[#0b181a] shadow-[0_0_34px_rgba(34,211,238,0.14)]"
                  animate={{ boxShadow: ["0 0 22px rgba(34,211,238,0.1)", "0 0 42px rgba(34,211,238,0.2)", "0 0 22px rgba(34,211,238,0.1)"] }}
                  transition={{ duration: 4.8, ease: "easeInOut", repeat: Infinity }}
                  aria-label="Ruchita Godse"
                >
                  <Image
                    src="/ruchita-godse.jpeg"
                    alt="Ruchita Godse"
                    fill
                    sizes="96px"
                    className="scale-[1.45] object-cover object-[49%_38%]"
                    priority={false}
                  />
                </motion.div>

                <div className="min-w-0">
                  <p className="text-xl font-semibold text-white">
                    Ruchita Godse
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-zinc-400">
                    <TerminalSquare className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                    Full Stack Developer
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-zinc-500">
                    <MapPin className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                    Mumbai, India
                  </p>
                </div>
              </div>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {profileTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-[#101010] px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative mt-6">
                <a
                  href="/Ruchita-Godse-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-sm font-semibold text-white transition duration-300 hover:border-cyan-200/25 hover:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </motion.aside>

            <motion.div
              variants={sectionReveal}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.025] p-6 sm:p-7"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(34,211,238,0.09),transparent_30%)]" />
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border border-cyan-200/12 bg-cyan-200/[0.055] px-3 py-1.5 text-sm font-medium text-cyan-100">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Bio
                </p>
                <div className="mt-6 space-y-5 text-base leading-8 text-zinc-400 sm:text-lg">
                  <p>
                    I&apos;m Ruchita, a Full Stack Developer who likes turning
                    complex workflows into calm, usable product experiences.
                  </p>
                  <p>
                    I work primarily with React and Next.js, but I like
                    understanding the bigger picture too: APIs, authentication,
                    databases, real-time systems, deployments, and everything
                    that makes an application actually work.
                  </p>
                  <p>
                    What I enjoy most is taking something complicated and
                    turning it into an experience that feels simple, intuitive,
                    and reliable.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
