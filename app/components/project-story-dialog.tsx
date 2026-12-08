"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { projects, type Project } from "../data/projects";

export function ProjectStoryDialog({ projectIndex, onClose }: { projectIndex: number; onClose: () => void }) {
  const project = projects[projectIndex];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      onClose={() => { if (!dialogRef.current?.open) onClose(); }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-sm border border-white/15 bg-[#101112] p-6 text-zinc-200 backdrop:bg-black/85 sm:p-10"
    >
      <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">Project notes</p>
          <h2 id={titleId} className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{project.name}</h2>
        </div>
        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close case study" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300"><X className="h-5 w-5" aria-hidden="true" /></button>
      </div>
      <ProjectStory project={project} />
    </dialog>
  );
}

function ProjectStory({ project }: { project: Project }) {
  return (
    <div className="space-y-7 py-7">
      {[
        ["The problem", project.caseStudy.problem],
        ["My contribution", project.caseStudy.built],
        ["Implementation", project.caseStudy.approach],
        ["The tricky part", project.caseStudy.challenges],
        ["The result", project.caseStudy.outcome],
      ].map(([title, body]) => (
        <div key={title} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
          <h3 className="text-sm font-medium text-white">{title}</h3>
          <p className="text-sm leading-7 text-zinc-400">{body}</p>
        </div>
      ))}
      <div className="border-t border-white/10 pt-6">
        <h3 className="text-sm font-medium">What the product does</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
          {project.caseStudy.functionality.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
      </div>
      <p className="border-t border-white/10 pt-5 text-xs leading-6 text-cyan-200/70">{project.caseStudy.technologies.join(" / ")}</p>
    </div>
  );
}
