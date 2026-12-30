import type { BrandIconName } from "./brand-icons";

export type Skill = { name: string; icon?: BrandIconName };
export type SkillGroup = {
  id: "languages" | "web" | "cloud" | "ai" | "data" | "iot";
  name: string;
  skills: Skill[];
};

/** The tech stack, shown as it is written here. */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    name: "Languages",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cplusplus" },
      { name: "C#", icon: "csharp" },
      { name: "R", icon: "r" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "SQL" },
    ],
  },
  {
    id: "web",
    name: "Web Development",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Node.js", icon: "nodejs" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Firebase", icon: "firebase" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css3" },
      { name: "Streamlit", icon: "streamlit" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "aws" },
      { name: "Microsoft Azure", icon: "azure" },
      { name: "Google Cloud", icon: "googlecloud" },
      { name: "Linux", icon: "linux" },
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Networking", icon: "cisco" },
    ],
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    skills: [
      { name: "RAG" },
      { name: "Multi-agent systems" },
      { name: "Gemini API", icon: "google" },
      { name: "Google ADK", icon: "google" },
      { name: "Amazon Bedrock", icon: "aws" },
      { name: "Ollama" },
      { name: "Llama 3.2" },
    ],
  },
  {
    id: "data",
    name: "Data & Knowledge",
    skills: [
      { name: "Microsoft Fabric", icon: "microsoft" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "ChromaDB" },
      { name: "SPARQL", icon: "semanticweb" },
      { name: "OWL", icon: "semanticweb" },
      { name: "RDFLib" },
      { name: "Protégé" },
    ],
  },
  {
    id: "iot",
    name: "Embedded & IoT",
    skills: [
      { name: "ESP32", icon: "espressif" },
      { name: "Sensors" },
      { name: "Motor control" },
      { name: "Telegram", icon: "telegram" },
    ],
  },
];
