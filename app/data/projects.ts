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

export type Project = {
  name: string;
  shortDescription: string;
  impact?: string;
  features: string[];
  tech: string[];
  links: ProjectLink[];
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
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

export const projectNotes = [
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
