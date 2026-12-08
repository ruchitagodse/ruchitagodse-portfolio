import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="relative px-5 pb-10 pt-32 sm:px-8 sm:pt-40 lg:px-12 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-3 text-sm text-zinc-400">
              <span className="h-px w-8 bg-cyan-300" aria-hidden="true" />
              Frontend Developer / Mumbai, India
            </p>
            <h1 className="mt-8 text-5xl font-medium leading-[1.05] tracking-[-0.055em] text-zinc-100 sm:text-7xl lg:text-[5.8rem]">
              Hi, I&apos;m Ruchita<span className="text-cyan-300">.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-3xl leading-[1.2] tracking-[-0.035em] text-zinc-300 sm:text-4xl lg:text-5xl">
              I build tools people<br className="hidden sm:block" /> use <span className="font-serif italic text-cyan-200">every day.</span>
            </p>
            <p className="mt-7 max-w-lg text-base leading-8 text-zinc-400">
              Dealership CRMs. HR platforms. A studio&apos;s booking calendar.
              I turn the complicated parts into interfaces that are easy to use,
              with React, Next.js, and TypeScript.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a href="#projects" className="inline-flex min-h-12 items-center gap-5 rounded-sm bg-cyan-300 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Take a look at my work <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="mailto:ruchitagodse217@gmail.com" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-300 underline decoration-white/25 underline-offset-8 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Let&apos;s talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />Open to frontend roles</span>
              <a href="https://github.com/ruchitagodse" target="_blank" rel="noreferrer" className="py-2 transition-colors hover:text-white">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/ruchitagodse/" target="_blank" rel="noreferrer" className="py-2 transition-colors hover:text-white">LinkedIn ↗</a>
              <a href="/Ruchita-Godse-Resume.pdf" target="_blank" rel="noreferrer" className="py-2 transition-colors hover:text-white">Resume ↗</a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-sm lg:mt-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[8rem] bg-zinc-900">
              <Image src="/ruchita-godse.jpeg" alt="Ruchita Godse" fill sizes="(min-width: 1024px) 384px, (min-width: 640px) 384px, 90vw" loading="eager" fetchPriority="high" className="object-cover object-[48%_45%]" />
            </div>
            <figcaption className="mt-5 flex items-start justify-between gap-4 border-t border-white/15 pt-4 text-xs leading-5 text-zinc-400">
              <span>A little curiosity.<br />A lot of figuring things out.</span>
              <span className="text-right text-zinc-400">Ruchita Godse<br />Developer &amp; lifelong learner</span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:mt-20 sm:grid-cols-4">
          {[
            ["2+", "years building for the web"],
            ["4", "selected projects"],
            ["200+", "employees using UJustGrow"],
            ["600+", "users on UJB"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col gap-2">
              <span className="text-2xl tracking-tight text-zinc-200">{value}</span>
              <span className="text-xs leading-5 text-zinc-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
