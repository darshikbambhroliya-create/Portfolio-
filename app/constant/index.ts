export interface Technology {
  name: string;
  category: string;
  role?: string;
  iconKey?: string;
  logo?: string;
  invertDark?: boolean;
}

export const technologies: Technology[] = [
  // Frontend (8)
  {
    name: "React",
    category: "Frontend",
    role: "UI Library",
    iconKey: "react",
  },
  {
    name: "Next.js",
    category: "Frontend",
    role: "React Framework",
    iconKey: "nextjs",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    role: "Typed JavaScript",
    iconKey: "typescript",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    role: "Core Language",
    iconKey: "javascript",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    role: "Utility Styling",
    iconKey: "tailwindcss",
  },
  {
    name: "Shadcn",
    category: "Frontend",
    role: "UI Components",
    iconKey: "shadcn",
  },
  {
    name: "HTML 5",
    category: "Frontend",
    role: "Semantic Markup",
    iconKey: "html5",
  },
  {
    name: "CSS3",
    category: "Frontend",
    role: "Layout & Styles",
    iconKey: "css3",
  },

  // Backend & APIs (4)
  {
    name: "Node.js",
    category: "Backend & APIs",
    role: "JS Runtime",
    iconKey: "nodejs",
  },
  {
    name: "Express.js",
    category: "Backend & APIs",
    role: "Web Framework",
    iconKey: "express",
  },
  {
    name: "REST API",
    category: "Backend & APIs",
    role: "API Architecture",
    iconKey: "rest",
  },
  {
    name: "Prisma ORM",
    category: "Backend & APIs",
    role: "Type-Safe ORM",
    iconKey: "prisma",
  },

  // Databases & Caching (4)
  {
    name: "PostgreSQL",
    category: "Databases & Caching",
    role: "Relational DB",
    iconKey: "postgresql",
  },
  {
    name: "MongoDB",
    category: "Databases & Caching",
    role: "Document DB",
    iconKey: "mongodb",
  },
  {
    name: "SQL",
    category: "Databases & Caching",
    role: "Query Language",
    iconKey: "sql",
  },
  {
    name: "Redis",
    category: "Databases & Caching",
    role: "In-Memory Cache",
    iconKey: "redis",
  },

  // AI & LLM (7)
  {
    name: "LLMs",
    category: "AI & LLM",
    role: "Language Models",
    iconKey: "llms",
  },
  {
    name: "AI Agents",
    category: "AI & LLM",
    role: "Autonomous Workflows",
    iconKey: "agents",
  },
  {
    name: "MCP",
    category: "AI & LLM",
    role: "Model Context Protocol",
    iconKey: "mcp",
  },
  {
    name: "RAG",
    category: "AI & LLM",
    role: "Retrieval Pipelines",
    iconKey: "rag",
  },
  {
    name: "LangChain",
    category: "AI & LLM",
    role: "LLM Framework",
    iconKey: "langchain",
  },
  {
    name: "Prompt Engineering",
    category: "AI & LLM",
    role: "Structured Prompting",
    iconKey: "prompt",
  },
  

  // DevOps & Tools (3)
  {
    name: "Docker",
    category: "DevOps & Tools",
    role: "Containers",
    iconKey: "docker",
  },
  {
    name: "Git",
    category: "DevOps & Tools",
    role: "Version Control",
    iconKey: "git",
  },
  {
    name: "GitHub",
    category: "DevOps & Tools",
    role: "Code Hosting",
    iconKey: "github",
  },
];
export const projects = [
  {
    title: "PostMan",
    description:
      "A full-featured e-commerce platform with real-time inventory management, secure payments, and an intuitive admin dashboard.",
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "PostgreSQL",
    ],
    liveUrl: "https://ecommerce-demo.com",
    githubUrl: "https://github.com/johndoe/ecommerce",
    features: [
      "Real-time inventory tracking",
      "Secure payment processing",
      "Admin dashboard",
      "Order management",
    ],
  },
  {
    title: "Own RabbitCode",
    description:
      "Smart task management application that uses AI to prioritize and categorize tasks, with team collaboration features.",
    image:
      "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js", "OpenAI", "MongoDB", "WebSocket"],
    liveUrl: "https://taskmanager-demo.com",
    githubUrl: "https://github.com/johndoe/taskmanager",
    features: [
      "AI task prioritization",
      "Real-time collaboration",
      "Custom workflows",
      "Analytics dashboard",
    ],
  },
  {
    title: "NotebookLLM",
    description:
      "Comprehensive social media analytics platform providing insights and engagement metrics across multiple platforms.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    technologies: ["Vue.js", "Python", "D3.js", "AWS", "Redis"],
    liveUrl: "https://analytics-demo.com",
    githubUrl: "https://github.com/johndoe/analytics",
    features: [
      "Cross-platform analytics",
      "Custom report generation",
      "Engagement tracking",
      "Trend analysis",
    ],
  },
];
