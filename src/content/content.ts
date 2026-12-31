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
        "Two years of hands-on programming and development experience, with a focus on clear interfaces, reliable workflows, and practical digital products.",
    },
    {
      period: "Ecommerce project",
      title: "Nova Wear — Ecommerce Website",
      description:
        "Developed a demo ecommerce experience for a modern clothing brand, including product listings, quick-add cart interactions, category browsing, newsletter signup, order/contact areas, and demo checkout.",
      liveUrl: "https://nova-wear-website.vercel.app",
    },
    {
      period: "Cinema booking project",
      title: "Nova Cinema — Interactive Movie Reservations",
      description:
        "Built a cinema appointment and booking website with day, movie, and showtime selection, seat reservation flow, demo checkout, login/sign-up, and logout options.",
      liveUrl: "https://nova-cinema-one.vercel.app",
    },
  ],
  projects: [] as Project[],
  socials: {
    github: "https://github.com/Omarinho-coder16",
    linkedin: "",
  },
} as const;
