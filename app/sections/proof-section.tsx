import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/section-heading";

export function ProofSection() {
  return (
    <section id="about" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="02" label="A little about me" title="Curious about how things work." />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="max-w-sm font-serif text-3xl italic leading-snug text-cyan-100/80 sm:text-4xl">The best part? Making something complicated feel simple.</p>
            <div className="mt-8 space-y-2 text-xs leading-6 text-zinc-400">
              <p>Ruchita Godse / Frontend Developer</p>
              <p>Mumbai, India · 2+ years of experience</p>
              <p className="text-cyan-200/70">Open to frontend opportunities</p>
            </div>
          </div>
          <div className="max-w-2xl space-y-6 text-base leading-8 text-zinc-400">
            <p>I&apos;m Ruchita. I build responsive web applications with React, Next.js, and TypeScript. I care about the small things: how a form behaves, how a screen responds, and whether the next step feels obvious.</p>
            <p>My work spans component architecture, API integration, and frontend performance through SSR and SSG. I also work with authentication, databases, automation, and production deployments, so I can follow a feature beyond the interface.</p>
            <p>I enjoy following a feature from the first conversation to the release, then improving it as people use it.</p>
            <a href="/Ruchita-Godse-Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-cyan-200 underline decoration-cyan-200/30 underline-offset-8 hover:text-white">More about my experience <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
