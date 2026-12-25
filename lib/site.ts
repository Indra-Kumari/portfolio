// All personal content lives here (taken from your CVs).
export const site = {
  name: "Indra Kumari",
  role: "Frontend Developer",
  roles: ["Frontend Developer", "Full-Stack Developer", "React Native Developer", "QA Engineer"],
  tagline: "Frontend Developer who builds fast, beautiful web apps",
  location: "Karachi, Pakistan",
  email: "indrakumari1024@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  photo: "/portrait.webp",
  about:
    "I build responsive web and mobile products with React, Next.js, React Native and TypeScript, across e-commerce, FinTech, B2B SaaS, social and AI platforms. My QA background means I don't just ship features. I break them first, so your users don't.",
  stats: [
    { value: "6", label: "Featured products" },
    { value: "5", label: "Industries" },
    { value: "Web + Mobile", label: "Platforms" },
  ],
  learning: ["FastAPI", "PostgreSQL", "Docker", "CI/CD", "RAG", "AI Agents", "MCP"],
  experience: [
    {
      role: "Frontend Developer",
      company: "Samarix",
      period: "Dec 2025 – Present",
      points: [
        "Lead frontend delivery for web and mobile client products.",
        "Turn Figma designs into pixel-accurate, responsive interfaces with REST APIs, Redux and React Query.",
        "Improve perceived performance with lazy loading, memoization and fewer re-renders.",
      ],
    },
    {
      role: "SQA Engineer (Intern)",
      company: "AZ Solutions",
      period: "Aug 2025 – Oct 2025",
      points: [
        "Wrote and ran manual test cases for web and mobile apps.",
        "Tracked defects and supported regression and smoke testing for releases.",
      ],
    },
  ],
  education: [
    { title: "Diploma in Software Engineering", place: "Aptech Pakistan", period: "2022 – 2025" },
    { title: "Bachelor in Science", place: "University of Sindh", period: "2021 – 2024" },
  ],
  skills: [
    { group: "Frontend & Mobile", wide: true, items: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "HTML5", "CSS3", "Responsive design"] },
    { group: "State & Forms", wide: false, items: ["Redux Toolkit", "Zustand", "Recoil", "TanStack Query", "React Hook Form", "Zod"] },
    { group: "Quality Assurance", wide: false, items: ["Manual testing", "Automation testing", "Regression", "API testing", "Test case design"] },
    { group: "Backend & APIs", wide: true, items: ["Python", "REST", "GraphQL", "WebSockets", "MySQL", "SQL Server", "Stripe", "Twilio", "Google Maps"] },
    { group: "Tools & AI", wide: true, full: true, items: ["Git", "GitHub", "Postman", "Swagger", "Jira", "Claude Code", "Cursor"] },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Indra-Kumari" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/indrakumari/" },
  ],
  nav: [
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
};
