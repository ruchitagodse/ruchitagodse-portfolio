import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/section-heading";

const education = [
  {
    qualification: "Bachelor of Engineering - Computer Engineering",
    institution: "Mumbai University",
    dates: "December 2021 - May 2024",
    result: "CGPA: 7.57",
  },
  {
    qualification: "Diploma in Information Technology",
    institution: "Government Polytechnic Mumbai",
    dates: "August 2018 - August 2021",
    result: "81%",
  },
];

export function ResumeRecognitionSection() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="06" label="Education & recognition" title="Learning along the way." />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            {education.map((item) => (
              <article key={item.qualification} className="border-b border-white/10 py-6 first:pt-0">
                <p className="text-xs leading-6 text-zinc-400">{item.dates}</p>
                <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight text-zinc-200">{item.qualification}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.institution} <span className="text-zinc-400">/</span> {item.result}</p>
              </article>
            ))}
            <p className="mt-5 text-xs leading-6 text-zinc-400">Languages / English, Hindi, Marathi</p>
          </div>
          <aside className="border-l border-cyan-200/25 pl-6 sm:pl-8">
            <p className="text-xs uppercase tracking-[0.15em] text-cyan-200">A little recognition</p>
            <h3 className="mt-5 max-w-xs font-serif text-3xl italic leading-snug text-zinc-200">Best Contributor<br />of the Month.</h3>
            <p className="mt-5 text-sm text-zinc-400">Karuyaki Solutions</p>
            <p className="mt-2 text-xs leading-6 text-zinc-400">February 2025 &amp; September 2025</p>
            <a href="/Ruchita-Godse-Resume.pdf" target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-cyan-200 underline decoration-cyan-200/30 underline-offset-8 hover:text-white">Read my full resume <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </aside>
        </div>
      </div>
    </section>
  );
}
