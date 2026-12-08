import Image from "next/image";
import { SectionHeading } from "../components/section-heading";

type Experience = {
  role: string;
  company: string;
  timeline: string;
  logoSrc: string;
  logoAlt: string;
  summary: string;
  skills: string[];
};

const experiences: Experience[] = [
  {
    role: "Junior Software Developer",
    company: "Karuyaki Solutions",
    timeline: "April 2025 - Present",
    logoSrc: "/karuyaki-logo.jpg",
    logoAlt: "Karuyaki logo",
    summary:
      "Owned end-to-end development, delivery, and maintenance of ExcelCars CRM. Built lead, inventory, insurance, loan, and registration workflows. Contributed to a 3-developer HRMS serving 200+ employees across 3 organizations, with WhatsApp leave updates. Improved SSR/SSG performance and managed Docker, CI/CD, deployments, and production monitoring.",
    skills: ["React.js", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Docker", "CI/CD"],
  },
  {
    role: "Executive Trainee",
    company: "Karuyaki Solutions",
    timeline: "October 2024 - March 2025",
    logoSrc: "/karuyaki-logo.jpg",
    logoAlt: "Karuyaki logo",
    summary:
      "Contributed 114 commits to UJB CRM, building frontend interfaces and REST APIs. Implemented referral and wallet workflows, lead nurturing, authorization checks, and role-management interfaces, plus scheduled Firebase automation and Excel-based data migration and reconciliation.",
    skills: ["React.js", "Next.js", "Firebase", "REST APIs", "RBAC", "Automation"],
  },
  {
    role: "Intern",
    company: "UJust Connect",
    timeline: "July 2024 - September 2024",
    logoSrc: "/ujustconnect-logo.png",
    logoAlt: "UJustConnect logo",
    summary:
      "Built referral management, onboarding, meeting scheduling, subscription, invoicing, wallet, and rewards features.",
    skills: ["Referrals", "Events", "Payments", "Wallet", "Rewards", "Community"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading number="05" label="Experience" title="Where I've put it into practice." description="From an internship to owning client delivery, learning by building and shipping." />
        <div>
          {experiences.map((experience) => (
            <article key={experience.role} className="grid gap-6 border-b border-white/10 py-9 first:pt-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-xs leading-6 text-zinc-400">{experience.timeline}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight text-zinc-100">{experience.role}</h3>
                <div className="mt-4 flex items-center gap-3">
                  <div className="relative h-8 w-8 overflow-hidden rounded-sm bg-white">
                    <Image src={experience.logoSrc} alt="" fill sizes="32px" className="object-contain" />
                  </div>
                  <p className="text-sm text-cyan-200/80">{experience.company}</p>
                </div>
              </div>
              <div>
                <p className="text-sm leading-8 text-zinc-400">{experience.summary}</p>
                <p className="mt-5 text-xs leading-6 text-zinc-400">{experience.skills.join(" / ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
