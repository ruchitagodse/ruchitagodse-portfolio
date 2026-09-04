import type { SVGProps } from "react";

export type TechIconName =
  | "api"
  | "ci"
  | "codex"
  | "docker"
  | "firebase"
  | "git"
  | "github"
  | "hrms"
  | "javascript"
  | "mysql"
  | "next"
  | "node"
  | "php"
  | "react"
  | "redux"
  | "scss"
  | "tailwind"
  | "typescript"
  | "vercel";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18A10.9 10.9 0 0 1 12 6.02c.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5.36 7.96H1.64V22h3.72V7.96ZM3.5 2A2.16 2.16 0 1 0 3.5 6.32 2.16 2.16 0 0 0 3.5 2Zm18.86 12.08c0-3.77-2.01-6.2-5.28-6.2-2.07 0-3.28 1.13-3.8 2.19h-.05V7.96H9.66V22h3.72v-6.94c0-1.83.35-3.6 2.61-3.6 2.23 0 2.26 2.08 2.26 3.72V22h3.72v-7.92Z" />
    </svg>
  );
}

export const techIconMap: Record<string, TechIconName> = {
  APIs: "api",
  "CI/CD": "ci",
  Codex: "codex",
  Docker: "docker",
  Firebase: "firebase",
  "Firebase Auth": "firebase",
  Git: "git",
  GitHub: "github",
  HRMS: "hrms",
  JavaScript: "javascript",
  MySQL: "mysql",
  "Next.js": "next",
  "Node.js": "node",
  PHP: "php",
  React: "react",
  "React.js": "react",
  Redux: "redux",
  "REST APIs": "api",
  SCSS: "scss",
  "Tailwind CSS": "tailwind",
  TypeScript: "typescript",
  Vercel: "vercel",
};

export function TechIcon({
  name,
  className = "h-4 w-4",
}: {
  name: TechIconName;
  className?: string;
}) {
  if (name === "react") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (name === "firebase") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4.8 18.8 7.2 3.7a.7.7 0 0 1 1.3-.22l2.6 4.9 2.1-3.98a.7.7 0 0 1 1.3.12l4.7 14.28-7.25 4.08a.9.9 0 0 1-.9 0L4.8 18.8Z" fill="#FFCA28" />
        <path d="m11.1 8.38-6.3 10.4 8.4-14.38a.7.7 0 0 1 1.3.12l1.56 4.74-4.96-.88Z" fill="#FFA000" />
        <path d="m4.8 18.8 6.3-10.42 3.35 6.38-2.5 8.12a.9.9 0 0 1-.9 0L4.8 18.8Z" fill="#F57F17" />
      </svg>
    );
  }

  if (name === "github") {
    return <GitHubIcon className={className} aria-hidden="true" />;
  }

  const labelMap: Record<Exclude<TechIconName, "firebase" | "github" | "react">, { label: string; color: string }> = {
    api: { label: "{ }", color: "#67E8F9" },
    ci: { label: "CI", color: "#67E8F9" },
    codex: { label: "AI", color: "#67E8F9" },
    docker: { label: "D", color: "#2496ED" },
    git: { label: "G", color: "#F05032" },
    hrms: { label: "HR", color: "#67E8F9" },
    javascript: { label: "JS", color: "#F7DF1E" },
    mysql: { label: "DB", color: "#00758F" },
    next: { label: "N", color: "#ffffff" },
    node: { label: "JS", color: "#68A063" },
    php: { label: "PHP", color: "#777BB4" },
    redux: { label: "R", color: "#764ABC" },
    scss: { label: "S", color: "#CD6799" },
    tailwind: { label: "~", color: "#38BDF8" },
    typescript: { label: "TS", color: "#3178C6" },
    vercel: { label: "V", color: "#ffffff" },
  };
  const icon = labelMap[name];

  return (
    <span
      className={`${className} inline-flex items-center justify-center rounded-[0.25rem] text-[0.62rem] font-black leading-none`}
      style={{ backgroundColor: `${icon.color}24`, color: icon.color }}
      aria-hidden="true"
    >
      {icon.label}
    </span>
  );
}
