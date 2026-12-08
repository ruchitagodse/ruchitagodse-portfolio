"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState, type ComponentType } from "react";

type StoryProps = { projectIndex: number; onClose: () => void };
type CaseStudyDialogProps = {
  projectIndex: number;
  triggerLabel: string;
  triggerAriaLabel: string;
};

export function CaseStudyDialog({ projectIndex, triggerLabel, triggerAriaLabel }: CaseStudyDialogProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [Dialog, setDialog] = useState<ComponentType<StoryProps> | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function openDialog() {
    setLoading(true);
    setFailed(false);
    try {
      const { ProjectStoryDialog } = await import("./project-story-dialog");
      setDialog(() => ProjectStoryDialog);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button ref={triggerRef} type="button" disabled={loading} aria-busy={loading} onClick={openDialog} aria-label={triggerAriaLabel} className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-cyan-200 underline decoration-cyan-200/30 underline-offset-8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
        {triggerLabel}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
      </button>
      {failed && <span role="alert" className="text-sm text-zinc-400">Couldn&apos;t load the story. Please try again.</span>}
      {Dialog && <Dialog projectIndex={projectIndex} onClose={() => {
        setDialog(null);
        triggerRef.current?.focus();
      }} />}
    </>
  );
}
