import { ArrowUpRight, ArrowUp } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/ruchitagodse" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ruchitagodse/" },
  { label: "Resume", href: "/Ruchita-Godse-Resume.pdf" },
  { label: "Portfolio", href: "https://ruchitagodse-portfolio.vercel.app/" },
];

export function ContactSection() {
  return (
    <section id="contact" className="px-5 pt-16 sm:px-8 sm:pt-24 lg:px-12">
      <div className="mx-auto max-w-7xl border-t border-white/15 pt-6">
        <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">07 / Get in touch</p>
        <div className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-5xl font-medium leading-[1.1] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">Something in mind?<br /><span className="font-serif italic text-cyan-200">Let&apos;s talk.</span></h2>
            <a href="mailto:ruchitagodse217@gmail.com" className="mt-8 inline-flex min-h-11 max-w-full items-center gap-3 break-all text-base text-zinc-300 underline decoration-white/25 underline-offset-8 hover:text-cyan-200 sm:text-xl">ruchitagodse217@gmail.com <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" /></a>
          </div>
          <div className="max-w-sm">
            <p className="flex items-center gap-2 text-xs text-cyan-200/80"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />Open to frontend opportunities</p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">Hiring, collaborating, or just talking about something you&apos;re building? I&apos;d love to hear from you.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm text-zinc-400 hover:text-white">{link.label}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>)}
            </div>
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 py-7 text-xs text-zinc-400">
          <div><p className="text-sm font-medium text-zinc-300">Ruchita Godse<span className="text-cyan-300">.</span></p><p className="mt-2">Frontend Developer · Mumbai, India</p></div>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}
