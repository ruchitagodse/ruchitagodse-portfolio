"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const bootSteps = [
  "Loading Design System",
  "Initializing React Runtime",
  "Registering UI Components",
  "Connecting Firebase Services",
  "Loading Project Registry",
  "Optimizing Experience",
  "Portfolio Ready",
];

const bootStorageKey = "ruchita-portfolio-booted-v2";

type BootLoaderProps = {
  show: boolean;
  onComplete: () => void;
};

export function BootLoader({ show, onComplete }: BootLoaderProps) {
  const [completedSteps, setCompletedSteps] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [launching, setLaunching] = useState(false);
  const launchStarted = useRef(false);

  const activeStep = useMemo(
    () => bootSteps[Math.min(completedSteps, bootSteps.length - 1)] ?? "",
    [completedSteps],
  );

  useEffect(() => {
    if (!show) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        sessionStorage.setItem(bootStorageKey, "true");
        onComplete();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onComplete, show]);

  useEffect(() => {
    if (!show || launching || completedSteps >= bootSteps.length) {
      return;
    }

    if (typedText.length < activeStep.length) {
      const typingDelay = window.setTimeout(() => {
        setTypedText(activeStep.slice(0, typedText.length + 1));
      }, 18);

      return () => window.clearTimeout(typingDelay);
    }

    const completeDelay = window.setTimeout(() => {
      setCompletedSteps((current) => current + 1);
      setTypedText("");
    }, completedSteps === bootSteps.length - 1 ? 260 : 95);

    return () => window.clearTimeout(completeDelay);
  }, [activeStep, completedSteps, launching, show, typedText]);

  useEffect(() => {
    if (!show || completedSteps < bootSteps.length || launchStarted.current) {
      return;
    }

    launchStarted.current = true;

    const launchingDelay = window.setTimeout(() => {
      setLaunching(true);
    }, 0);

    const launchDelay = window.setTimeout(() => {
      sessionStorage.setItem(bootStorageKey, "true");
      onComplete();
    }, 520);

    return () => {
      window.clearTimeout(launchingDelay);
      window.clearTimeout(launchDelay);
    };
  }, [completedSteps, onComplete, show]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[#070707] px-5 text-white"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -28,
            scale: 0.985,
            filter: "blur(10px)",
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.09),transparent_38%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />

          <motion.div
            className="relative w-full max-w-xl rounded-xl border border-white/10 bg-white/[0.035] p-4 shadow-[0_24px_90px_rgba(8,145,178,0.1)] backdrop-blur-xl sm:p-5"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(103,232,249,0.35)]" />
            </div>

            <div className="font-[family-name:var(--font-terminal)] text-xs leading-6 text-zinc-300 sm:text-sm">
              <div className="mb-3 text-zinc-100">
                <span className="text-cyan-300">$</span> npx ruchita-portfolio
              </div>

              <div className="space-y-1" aria-live="polite">
                {bootSteps.map((step, index) => {
                  const isComplete = index < completedSteps;
                  const isActive = index === completedSteps;

                  return (
                    <div
                      key={step}
                      className="flex min-h-6 items-center gap-2.5 text-zinc-400"
                    >
                      {isComplete ? (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-emerald-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <span className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span className={isComplete ? "text-zinc-200" : ""}>
                        {isComplete ? step : isActive ? typedText : ""}
                        {isActive ? (
                          <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-cyan-300 motion-safe:animate-pulse" />
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </div>

              <motion.div
                className="mt-4 text-cyan-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: launching ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                Launching<span className="motion-safe:animate-pulse">...</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
