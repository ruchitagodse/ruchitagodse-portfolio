import { SectionHeading } from "../components/section-heading";

const buildItems = [
  {
    number: "01",
    title: "Product Interfaces",
    description:
      "Responsive, polished interfaces that feel intuitive and work beautifully across devices.",
  },
  {
    number: "02",
    title: "Scalable Applications",
    description:
      "Modern web applications designed with reusable components and maintainable architecture.",
  },
  {
    number: "03",
    title: "Real-Time Experiences",
    description:
      "Applications involving live updates, communication, notifications, and real-time workflows.",
  },
  {
    number: "04",
    title: "Business Platforms",
    description:
      "Complex platforms that bring workflows, users, payments, analytics, and automation together.",
  },
];

export function WhatIBuildSection() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="03" label="What I build" title="Interfaces with a job to do." />
        <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {buildItems.map((item) => (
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
