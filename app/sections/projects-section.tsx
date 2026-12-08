"use client";

import { ArrowUpRight, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ProjectLink = {
  label: string;
  href?: string;
};

type CaseStudy = {
  problem: string;
  built: string;
  functionality: string[];
  approach: string;
  challenges: string;
  outcome: string;
  technologies: string[];
};

type Project = {
  name: string;
  shortDescription: string;
  impact?: string;
  features: string[];
  tech: string[];
  links: ProjectLink[];
  caseStudy: CaseStudy;
};

const projects: Project[] = [
  {
    name: "ExcelCars - Car Dealership CRM",
    shortDescription: "Client project: owned end-to-end development, delivery, and maintenance of a dealership CRM.",
    features: ["Lead Management", "Vehicle Inventory", "Loan Processing", "Insurance", "Registration", "Reports"],
    tech: ["Next.js", "React.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js"],
    links: [],
    caseStudy: {
      problem: "A lead could arrive through the dealership website, CarDekho, or Justdial. Staff needed to assign it, track the follow-up, and connect the sale to inventory, finance, insurance, and registration.",
      built: "I owned ExcelCars from development through delivery and ongoing maintenance. I built the lead, inventory, insurance, loan, and registration modules, along with dashboards and role-based access.",
      functionality: ["Lead capture from the website, CarDekho, and Justdial", "Staff assignment and follow-up tracking", "Vehicle inventory, loan processing, insurance renewals, and registration", "WhatsApp and email integration, reminders, and delivery tracking", "Dashboards and Excel reports"],
      approach: "The application uses PostgreSQL and Prisma for its data layer and NextAuth.js for authentication. WhatsApp and email integrations support reminders and delivery tracking; dashboards and Excel exports support reporting.",
      challenges: "The main complexity was connecting the handoffs: lead source, staff assignment, follow-up, and the operational steps around a vehicle sale. These workflows had to work alongside role-based access.",
      outcome: "Delivered a dealership CRM covering the path from lead capture to vehicle delivery, and continued maintaining it after release.",
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth.js"],
    },
  },
  {
    name: "UJustGrow - Multi-Tenant HRMS",
    shortDescription: "Team project: contributed to a multi-tenant HRMS as part of a 3-developer team.",
    impact: "200+ employees · 3 organizations",
    features: ["Recruitment", "Onboarding", "Attendance", "Leave", "Offboarding", "RBAC"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Firebase", "Redis", "Docker"],
    links: [{ label: "GitHub Repo", href: "https://github.com/ruchitagodse/MultiTenantHRMS" }],
    caseStudy: {
      problem: "Three organizations needed HR workflows in one platform while keeping each organization's access and data separate. Attendance also had to account for late logins, work locations, breaks, and regularization.",
      built: "As one of three developers, I contributed to recruitment, onboarding, attendance, leave, offboarding, and reporting. My work also included WhatsApp leave-update automation.",
      functionality: ["Candidates, requisitions, interviews, offers, contracts, and hiring finance", "Break reasons, work locations, late-login reasons, and attendance regularization", "Leave reports and WhatsApp leave updates", "Exit cases, clearance, documents, and employee profiles", "Push notifications and PWA support"],
      approach: "The team combined organization-level access controls and tenant isolation with employee lifecycle workflows. Push notifications and PWA support extended the employee-facing experience.",
      challenges: "Attendance required more than a present-or-absent state. The product supports break reasons, work locations, late-login reasons, regularization, and leave reports alongside organization-specific access.",
      outcome: "The team-built HRMS is used by 200+ employees across 3 organizations.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Firebase", "Redis", "Docker"],
    },
  },
  {
    name: "UJB CRM",
    shortDescription: "Team project: built frontend interfaces, REST APIs, referrals, wallet workflows, and automation for a community platform.",
    impact: "600+ community users",
    features: ["Referrals", "Rewards", "Wallet", "Prospects", "Events", "Automation"],
    tech: ["Next.js", "React.js", "JavaScript", "Firebase", "Firestore", "WhatsApp API", "EmailJS"],
    links: [{ label: "GitHub Repo", href: "https://github.com/ruchitagodse/UJB" }],
    caseStudy: {
      problem: "Referrals, rewards, wallet balances, prospect follow-ups, and member communication all formed part of the same community workflow. The platform needed to connect those tasks with events and member content.",
      built: "I contributed 114 commits as part of the team: frontend interfaces, REST APIs, referral and wallet workflows, lead nurturing, authorization checks, and role-management screens.",
      functionality: ["Referral tracking, reward calculations, and points-based incentives", "Wallet workflows and payment reporting", "Prospect assessments, follow-ups, feedback, and onboarding", "Email and WhatsApp communication, birthday and festival automation", "Events, content, profiles, bank-detail encryption, and Excel data migration"],
      approach: "Scheduled Firebase automation handled recurring communication. Email and WhatsApp supported onboarding and follow-ups, while Excel-based migration and reconciliation utilities supported data work.",
      challenges: "Reward calculations, wallet workflows, and payment reports needed to sit alongside authorization and role management. Data migration also required reconciliation rather than simply importing rows.",
      outcome: "Contributed to a community platform supporting 600+ users.",
      technologies: ["Next.js", "React.js", "JavaScript", "Firebase", "Firestore", "WhatsApp API", "EmailJS"],
    },
  },
  {
    name: "StudioCalendar by PROSPERA",
    shortDescription: "A Pilates studio booking system with credit-based memberships, scheduling, waitlists, and attendance.",
    features: ["Bookings", "Memberships", "FIFO Waitlists", "Scheduling", "Attendance", "Role-Based Access"],
    tech: ["Next.js", "React.js", "TypeScript", "Firebase", "Firestore"],
    links: [{ label: "GitHub Repo", href: "https://github.com/ruchitagodse/pilatesstudiocalendar" }],
    caseStudy: {
      problem: "A class booking affects both the studio's available places and a member's credits. Rescheduling, full classes, and trainer conflicts added exceptions to that basic flow.",
      built: "I built credit-based memberships, capacity checks, rescheduling, class schedules, trainer assignments, and attendance across role-based interfaces.",
      functionality: ["Credit-based memberships and booking capacity checks", "Rescheduling with transactional updates", "FIFO waitlists with automatic promotion", "Class scheduling and trainer assignments", "Conflict prevention and attendance across role-based interfaces"],
      approach: "Rescheduling uses transactional updates. Full classes use a first-in, first-out waitlist with automatic promotion, so a released place can go to the next person in line.",
      challenges: "The central challenge was keeping credits, capacity, and waitlist order consistent when a booking changed, while also preventing scheduling conflicts.",
      outcome: "Implemented the booking, membership, scheduling, and attendance workflows, including transactional rescheduling and automatic waitlist promotion.",
      technologies: ["Next.js", "React.js", "TypeScript", "Firebase", "Firestore"],
    },
  },
];

const projectNotes = [
  {
    title: "ExcelCars",
    category: "Car dealership CRM",
    role: "End-to-end ownership · Client project",
    summary: "From a new lead to the keys changing hands.",
    contribution: "I owned development, delivery, and maintenance, connecting lead capture, vehicle inventory, finance, and follow-ups in one place.",
    detail: "Website, CarDekho & Justdial → lead assignment → follow-up → delivery",
  },
  {
    title: "UJustGrow",
    category: "Multi-tenant HRMS",
    role: "3-developer team · Product contribution",
    summary: "Making the working day a little simpler.",
    contribution: "I contributed to recruitment, onboarding, attendance, leave, offboarding, and reporting, including WhatsApp leave updates.",
    detail: "200+ employees across 3 organizations",
  },
  {
    title: "UJB CRM",
    category: "Business & community",
    role: "Team project · 114 commits contributed",
    summary: "Keeping a growing community connected.",
    contribution: "I built frontend interfaces, REST APIs, referral and wallet workflows, role-management interfaces, and scheduled automation.",
    detail: "A community platform supporting 600+ users",
  },
  {
    title: "StudioCalendar",
    category: "Pilates studio booking · by PROSPERA",
    role: "Booking & scheduling application",
    summary: "A place for every class. A fair waitlist.",
    contribution: "I built credit-based memberships, capacity checks, transactional rescheduling, and FIFO waitlists with automatic promotion.",
    detail: "Memberships, classes, trainers, and attendance",
  },
];

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !activeProject) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [activeProject]);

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
                {featured && <ProjectDetails project={project} note={note} onOpen={() => setActiveProject(project)} featured />}
              </div>
              {!featured && (
                <div className="sm:col-start-2 lg:col-start-auto">
                  <ProjectDetails project={project} note={note} onOpen={() => setActiveProject(project)} />
                </div>
              )}
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={() => setActiveProject(null)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>(
            'button, a[href], [tabindex="0"]',
          );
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
        onClick={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}
        data-lenis-prevent
        aria-modal="true"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-sm border border-white/15 bg-[#101112] p-6 text-zinc-200 backdrop:bg-black/85 sm:p-10"
      >
        {activeProject && (
          <>
            <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">Project notes</p>
                <h2 id="case-study-title" className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{activeProject.name}</h2>
              </div>
              <button type="button" onClick={() => setActiveProject(null)} aria-label="Close case study" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300"><X className="h-5 w-5" aria-hidden="true" /></button>
            </div>
            <div className="space-y-7 py-7">
              {[
                ["The problem", activeProject.caseStudy.problem],
                ["My contribution", activeProject.caseStudy.built],
                ["Implementation", activeProject.caseStudy.approach],
                ["The tricky part", activeProject.caseStudy.challenges],
                ["The result", activeProject.caseStudy.outcome],
              ].map(([title, body]) => (
                <div key={title} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <h3 className="text-sm font-medium text-white">{title}</h3>
                  <p className="text-sm leading-7 text-zinc-400">{body}</p>
                </div>
              ))}
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-sm font-medium">What the product does</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-zinc-400">
                  {activeProject.caseStudy.functionality.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <p className="border-t border-white/10 pt-5 text-xs leading-6 text-cyan-200/70">{activeProject.caseStudy.technologies.join(" / ")}</p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

function ProjectDetails({ project, note, onOpen, featured = false }: {
  project: Project;
  note: (typeof projectNotes)[number];
  onOpen: () => void;
  featured?: boolean;
}) {
  return (
    <div>
      <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">{note.contribution}</p>
      {!featured && <p className="mt-4 text-sm text-zinc-200">{note.detail}</p>}
      <p className="mt-5 text-xs leading-6 text-zinc-400">{project.tech.slice(0, featured ? 6 : 5).join(" / ")}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="button" onClick={onOpen} aria-label={featured ? `Read the project story: ${note.title}` : `My contribution to ${note.title}`} className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-cyan-200 underline decoration-cyan-200/30 underline-offset-8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
          {featured ? "Read the project story" : "My contribution"}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
        </button>
        {project.links.filter((link) => link.href).map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`Source code for ${note.title} on GitHub`} className="inline-flex min-h-11 items-center gap-1 text-xs text-zinc-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
            Source code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
