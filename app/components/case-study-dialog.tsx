"use client";

import { ArrowRight, X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";

type CaseStudyDialogProps = {
  title: string;
  triggerLabel: string;
  triggerAriaLabel: string;
  children: ReactNode;
};

export function CaseStudyDialog({ title, triggerLabel, triggerAriaLabel, children }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const titleId = useId();

  function openDialog() {
    previousOverflow.current = document.body.style.overflow;
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  return (
    <>
      <button ref={triggerRef} type="button" onClick={openDialog} aria-label={triggerAriaLabel} className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-cyan-200 underline decoration-cyan-200/30 underline-offset-8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
        {triggerLabel}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-modal="true"
        onClose={() => {
          document.body.style.overflow = previousOverflow.current;
          triggerRef.current?.focus();
        }}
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
            <h2 id={titleId} className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{title}</h2>
          </div>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close case study" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300"><X className="h-5 w-5" aria-hidden="true" /></button>
        </div>
        {children}
      </dialog>
    </>
  );
}
