import { SectionHeading } from "../components/section-heading";

const stackGroups = [
  {
    title: "Frontend",
    tools: ["React.js", "Next.js App Router", "TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS", "Tailwind CSS", "Responsive Design", "Recharts"],
  },
  {
    title: "Backend & Databases",
    tools: ["Node.js", "REST APIs", "PostgreSQL", "Prisma", "Drizzle ORM", "Firebase", "Firestore", "Supabase", "Redis", "Zod"],
  },
  {
    title: "Authentication & Security",
    tools: ["NextAuth.js", "Firebase Auth", "Supabase Auth", "JWT", "RBAC", "Multi-Tenant Data Isolation"],
  },
  {
    title: "Deployment & Workflow",
    tools: ["Git", "Docker", "Docker Compose", "Vercel", "CI/CD", "Production Monitoring"],
  },
  {
    title: "Integrations & Automation",
    tools: ["WhatsApp Cloud API", "Meta Webhooks", "EmailJS", "Nodemailer", "Firebase Cloud Functions", "Push Notifications"],
  },
  {
    title: "Testing",
    tools: ["Vitest", "Playwright", "Node.js Test Runner"],
  },
];

export function ToolkitSection() {
  return (
    <section id="skills" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="04" label="My toolkit" title="The tools behind the work." description="React, Next.js, and TypeScript are my core. These are the tools I use around them to deliver a working product." />
        <div className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-white/10 pb-8 text-2xl font-medium tracking-tight text-zinc-200 sm:gap-x-10 sm:text-3xl">
          <span>React<span className="text-cyan-300">.</span></span>
          <span>Next.js<span className="text-cyan-300">.</span></span>
          <span>TypeScript<span className="text-cyan-300">.</span></span>
          <span>Tailwind CSS<span className="text-cyan-300">.</span></span>
        </div>
        <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
          {stackGroups.map((group) => (
            <div key={group.title} className="border-b border-white/10 pb-7">
              <h3 className="text-sm font-medium text-cyan-100/90">{group.title}</h3>
              <p className="mt-3 text-sm leading-8 text-zinc-400">{group.tools.join(" / ")}</p>
            </div>
          ))}
        </div>
        <p className="mt-7 text-xs leading-6 text-zinc-400">Component architecture / SSR &amp; SSG / API workflows / Multi-tenant applications</p>
      </div>
    </section>
  );
}
