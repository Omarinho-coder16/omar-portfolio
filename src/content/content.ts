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
    "A programmer and developer with 2 years of experience, focused on building useful digital experiences.",
  specialty:
    "[PLACEHOLDER] Add your specialty — the kind of products or problems you most enjoy solving.",
  bio:
    "Omar Mohamed is a programmer and developer with 2 years of experience. This short bio is ready for you to expand in content.ts.",
  photo: {
    src: "/placeholder-photo.svg",
    alt: "Placeholder profile photo for Omar Mohamed",
  },
  cvUrl: "",
  skills: {
    Frontend: [
      "[PLACEHOLDER] Add frontend skills, e.g. React, Next.js, TypeScript",
    ],
    Backend: [
      "[PLACEHOLDER] Add backend skills, e.g. Node.js, APIs, authentication",
    ],
    Databases: [
      "[PLACEHOLDER] Add database skills, e.g. PostgreSQL, MongoDB",
    ],
    Tools: [
      "[PLACEHOLDER] Add tools, e.g. Git, Docker, VS Code",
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
    {
      period: "[PLACEHOLDER]",
      title: "Work history",
      description:
        "Add your work history, employers, roles, dates, and responsibilities.",
      placeholder: true,
    },
    {
      period: "[PLACEHOLDER]",
      title: "Education",
      description:
        "Add your education, institution, qualification, and dates.",
      placeholder: true,
    },
  ],
  projects: [] as Project[],
  socials: {
    github: "",
    linkedin: "",
  },
} as const;
