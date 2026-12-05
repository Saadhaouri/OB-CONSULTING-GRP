/**
 * Tech stack marquee. Shown as typographic tiles for now.
 * To use real logos, drop SVGs in /public/logos and set `logo: "/logos/dotnet.svg"`.
 */
export type Tech = { name: string; logo?: string };

export const techStack: Tech[] = [
  { name: ".NET" },
  { name: "C#" },
  { name: "React" },
  { name: "Next.js" },
  { name: "TypeScript" },
  { name: "Node.js" },
  { name: "SQL Server" },
  { name: "PostgreSQL" },
  { name: "Odoo" },
  { name: "Tailwind CSS" },
  { name: "Azure / IIS" },
  { name: "Git" },
];
