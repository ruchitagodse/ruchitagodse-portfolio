import { SectionHeading } from "../components/section-heading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Map the user's task, the handoffs, and the exceptions before building the screen.",
  },
  {
    number: "02",
    title: "Structure",
    description:
      "Define the components, API contracts, permissions, and loading and error states.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Connect the interface to real data and check the workflow across screen sizes.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Test the edge cases, ship, and use production feedback to guide the next change.",
  },
];

export function HowIWorkSection() {
  return (
    <section id="approach" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="03" label="How I work" title="Understand. Build. Keep improving." />
        <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <article key={item.number} className="border-t border-white/10 pt-5">
              <span className="font-mono text-xs text-zinc-400">{item.number}</span>
              <h3 className="mt-5 text-xl font-medium tracking-tight text-zinc-200">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
