import { ArrowUpRight } from "lucide-react";
import { CaseStudyDialog } from "../components/case-study-dialog";

import { projects, projectNotes, type Project } from "../data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">01 / Selected work</p>
            <h2 className="mt-5 text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl">A few things I&apos;ve built.</h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-zinc-400">Different products, real workflows.<br />Here&apos;s where I put my skills to work.</p>
        </div>

        {projects.map((project, index) => {
          const note = projectNotes[index];
          const featured = index === 0;
          return (
            <article key={project.name} className={featured ? "mb-10 grid overflow-hidden rounded-sm border border-white/10 lg:grid-cols-[1.05fr_1fr]" : "grid gap-5 border-t border-white/10 py-10 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_0.85fr_1.15fr] lg:gap-8 lg:py-12"}>
              {featured ? (
                <div className="flex min-h-72 flex-col justify-between bg-[#112326] p-7 sm:min-h-96 sm:p-10">
                  <div className="flex items-center justify-between text-xs text-cyan-100/60"><span>FEATURED PROJECT</span><span>01 / 04</span></div>
                  <div className="py-10">
                    <p className="text-5xl font-medium tracking-[-0.06em] text-cyan-100 sm:text-7xl">ExcelCars<span className="text-cyan-400">.</span></p>
                    <p className="mt-4 max-w-xs font-serif text-2xl italic leading-snug text-cyan-100/70">{note.summary}</p>
                  </div>
                  <p className="max-w-sm border-t border-cyan-100/15 pt-5 text-xs leading-6 text-cyan-100/55">{note.detail}</p>
                </div>
              ) : (
                <span className="pt-1 font-mono text-sm text-zinc-400">0{index + 1}</span>
              )}

              <div className={featured ? "flex flex-col justify-center bg-[#101112] p-7 sm:p-10" : "min-w-0"}>
                <p className="text-xs leading-6 text-cyan-200/80">{note.category}</p>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-white sm:text-4xl">{featured ? "One CRM for the whole dealership." : note.title}</h3>
                <p className="mt-4 text-xs leading-6 text-zinc-400">{note.role}</p>
                {featured && <ProjectDetails project={project} note={note} index={index} featured />}
              </div>
              {!featured && (
                <div className="sm:col-start-2 lg:col-start-auto">
                  <ProjectDetails project={project} note={note} index={index} />
                </div>
              )}
            </article>
          );
        })}
      </div>

    </section>
  );
}

function ProjectDetails({ project, note, index, featured = false }: {
  project: Project;
  index: number;
  note: (typeof projectNotes)[number];
  featured?: boolean;
}) {
  return (
    <div>
      <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">{note.contribution}</p>
      {!featured && <p className="mt-4 text-sm text-zinc-200">{note.detail}</p>}
      <p className="mt-5 text-xs leading-6 text-zinc-400">{project.tech.slice(0, featured ? 6 : 5).join(" / ")}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <CaseStudyDialog
          projectIndex={index}
          triggerLabel={featured ? "Read the project story" : "My contribution"}
          triggerAriaLabel={featured ? `Read the project story: ${note.title}` : `My contribution to ${note.title}`}
        />
        {project.links.filter((link) => link.href).map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`Source code for ${note.title} on GitHub`} className="inline-flex min-h-11 items-center gap-1 text-xs text-zinc-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
            Source code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
