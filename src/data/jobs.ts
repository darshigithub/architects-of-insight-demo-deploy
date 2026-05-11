export type Job = {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  experience: string;
  short: string;
  responsibilities: string[];
  skills: string[];
  qualifications: string[];
  technologies: string[];
  benefits: string[];
};

export const jobs: Job[] = [
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineer",
    team: "AI Practice",
    location: "Remote (US / EU)",
    type: "Full-time",
    experience: "4+ years",
    short: "Ship production LLM pipelines, RAG systems, and predictive models for Fortune 500 clients.",
    responsibilities: [
      "Design and ship RAG and agentic systems against complex enterprise data",
      "Own model evaluation, monitoring, and continuous improvement loops",
      "Partner with client engineering teams on architecture and code reviews",
    ],
    skills: ["Python", "PyTorch", "LangChain / LlamaIndex", "Vector databases", "MLOps"],
    qualifications: [
      "4+ years building ML systems in production",
      "Hands-on experience with LLMs and embeddings",
      "Strong grasp of evaluation and observability",
    ],
    technologies: ["OpenAI", "Anthropic", "AWS Bedrock", "Pinecone", "Weights & Biases"],
    benefits: ["Top-of-band compensation", "Remote-first", "Annual learning budget", "Health, dental, vision"],
  },
  {
    id: "react-developer",
    title: "Senior React Developer",
    team: "Product Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    experience: "5+ years",
    short: "Build the frontends for AI copilots and analytics platforms used by enterprise teams every day.",
    responsibilities: [
      "Architect performant React applications with modern tooling",
      "Translate complex AI workflows into intuitive UI",
      "Set quality bars for accessibility, performance, and DX",
    ],
    skills: ["React", "TypeScript", "TanStack Router/Query", "Tailwind", "Testing"],
    qualifications: ["5+ years shipping React in production", "Strong design sense", "Experience with SSR and edge runtimes"],
    technologies: ["TanStack Start", "Vite", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
    benefits: ["Equity track", "Remote-first", "Top hardware", "Conference budget"],
  },
  {
    id: "data-engineer",
    title: "Data Engineer",
    team: "Data Practice",
    location: "Remote (US / EU)",
    type: "Full-time",
    experience: "3+ years",
    short: "Build lakehouse and streaming architectures that power analytics and AI for global enterprises.",
    responsibilities: [
      "Design dbt models and lakehouse schemas for scale",
      "Implement CDC and streaming pipelines",
      "Establish data contracts and quality gates",
    ],
    skills: ["SQL", "Python", "dbt", "Spark / Databricks", "Kafka"],
    qualifications: ["3+ years in data engineering", "Production warehouse experience", "Strong communication"],
    technologies: ["Snowflake", "Databricks", "dbt", "Airflow", "Kafka"],
    benefits: ["Remote-first", "Stipend for home office", "Learning budget"],
  },
  {
    id: "python-developer",
    title: "Python Developer",
    team: "Backend Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    experience: "3+ years",
    short: "Build the APIs and services behind our AI and CLM platforms.",
    responsibilities: ["Design and ship REST/GraphQL services", "Integrate with enterprise systems", "Own performance and reliability"],
    skills: ["Python", "FastAPI", "PostgreSQL", "Async / concurrency", "Cloud (AWS/GCP)"],
    qualifications: ["3+ years building backend services", "Strong testing discipline"],
    technologies: ["FastAPI", "Postgres", "Redis", "Docker", "Terraform"],
    benefits: ["Remote-first", "Health benefits", "Equity track"],
  },
  {
    id: "clm-consultant",
    title: "CLM Consultant",
    team: "Advisory",
    location: "Remote (US)",
    type: "Full-time",
    experience: "5+ years",
    short: "Lead CLM strategy engagements — playbooks, workflow design, and platform selection.",
    responsibilities: ["Lead client CLM transformations", "Design playbooks and workflows", "Evaluate platforms (Ironclad, Agiloft, etc.)"],
    skills: ["Contract operations", "Process design", "Stakeholder management", "Workshop facilitation"],
    qualifications: ["5+ years in CLM/legal ops", "Cross-industry experience", "Strong written communication"],
    technologies: ["Ironclad", "DocuSign CLM", "Agiloft", "Salesforce"],
    benefits: ["Senior comp band", "Remote-first", "Travel allowance"],
  },
];
