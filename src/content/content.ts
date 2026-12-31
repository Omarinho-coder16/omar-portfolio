export type Project = {
  name: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  sourceUrl?: string;
};

export const portfolioContent = {
  name: "Omar Mohamed",
  role: "Programmer and Developer",
  experienceYears: 2,
  email: "mindgames765@gmail.com",
  headline:
    "A programmer and developer with 2 years of experience, building polished, responsive digital experiences for employers and clients.",
  bio:
    "Omar Mohamed is a programmer and developer with 2 years of hands-on experience. I focus on clear, useful interfaces, reliable full-stack workflows, and production-ready delivery.",
  skills: {
    Frontend: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive mobile-first layouts",
      "Accessible interfaces",
      "Dark and light themes",
      "Motion and reduced-motion support",
      "SEO metadata and Open Graph",
    ],
    Backend: [
      "Node.js",
      "Server API routes",
      "Server-side form handling",
      "Zod validation",
      "Resend email delivery",
      "Reply-to email workflows",
      "Honeypot spam protection",
      "Rate limiting",
      "Environment variable security",
    ],
    Databases: [
      "Database integration when a project requires it",
      "Data modeling and structured content",
      "CRUD workflow planning",
      "Environment-based configuration",
    ],
    Tools: [
      "Git",
      "GitHub",
      "Vercel",
      "VS Code",
      "npm",
      "GitHub repository setup",
      "Vercel deployment",
      "Production environment setup",
      "Lighthouse-focused performance work",
      "Browser and responsive testing",
      "README and setup documentation",
    ],
  },
  experience: [
    {
      period: "2 years",
      title: "Programming and development experience",
      description:
        "Hands-on programming and development experience. Add employers, roles, achievements, and dates in content.ts.",
      placeholder: true,
    },
  ],
  projects: [] as Project[],
  socials: {
    github: "https://github.com/Omarinho-coder16",
    linkedin: "",
  },
} as const;
