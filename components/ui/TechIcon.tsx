import Image from "next/image";

const icons: Record<string, string> = {
  "C++": "cplusplus", Java: "java", Python: "python", JavaScript: "javascript",
  TypeScript: "typescript", SQL: "sql", HTML: "html", CSS: "css", React: "react",
  "Next.js": "nextjs", "Tailwind CSS": "tailwind", MySQL: "mysql", PostgreSQL: "postgresql",
  Git: "git", GitHub: "github", "VS Code": "vscode", Vercel: "vercel", Figma: "figma",
};

export const TECH_USAGE: Record<string, string> = {
  "C++": "Build compiled programs and model record operations.",
  Java: "Practice object-oriented programming and data structures.",
  Python: "Implement application logic with readable, modular code.",
  JavaScript: "Add interactive behavior to browser interfaces.",
  TypeScript: "Use static types to describe application data and components.",
  SQL: "Query and organize relational records.",
  HTML: "Structure accessible web content.",
  CSS: "Style layouts and responsive interfaces.",
  React: "Compose interfaces from reusable components.",
  "Next.js": "Build React applications with routing and server rendering.",
  "Tailwind CSS": "Compose responsive styles with utility classes.",
  MySQL: "Store and query relational data.",
  PostgreSQL: "Store structured data and query related tables.",
  Git: "Track changes and manage source history.",
  GitHub: "Host repositories and review source changes.",
  "VS Code": "Edit and navigate source code.",
  Vercel: "Deploy and host web applications.",
  Figma: "Design and inspect interface layouts.",
};

export function TechIcon({ name }: { name: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return <Image src={`/images/tech/${icon}.svg`} alt="" width={24} height={24} unoptimized className="h-6 w-6 object-contain" />;
}
