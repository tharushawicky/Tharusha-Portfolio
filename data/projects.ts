import type { PortfolioImage } from "./images";

export type EvaluationResult = {
  title: string;
  value: string;
  note: string;
  /** Bar lengths from 0 to 100. */
  before: number;
  after: number;
};

export type ProjectCaseStudy = {
  accent: "signal" | "pulse";
  overview: { heading: string; text: string }[];
  safeguards?: { heading: string; items: string[] };
  evaluation?: { note: string; results: EvaluationResult[] };
};

export type Project = {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  /** Everything used. Shown in full in the case study. */
  technologies: string[];
  /** Up to six technologies for the homepage. Defaults to all of them. */
  highlights?: string[];
  /** Academic or team context. */
  context?: string;
  /** Verified URLs only. Links stay hidden without one. */
  githubUrl?: string;
  demoUrl?: string;
  images?: PortfolioImage[];
  features?: { title: string; text: string }[];
  caseStudy?: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    id: "intellisort",
    title: "IntelliSort",
    subtitle: "Automated Weight-Based Sorting System",
    category: "Embedded Systems / IoT / Industrial Automation",
    context: "First-year hardware project at KDU, built by a team of five",
    description:
      "Collaboratively developed an ESP32-based automated sorting system integrating infrared sensors, weight measurement, conveyor belts and motor-driven mechanisms to classify objects according to their weight.",
    images: [
      {
        src: "/images/projects/intellisort/team.webp",
        alt: "The five members of Team 15 standing around the wooden IntelliSort conveyor prototype, with the project poster behind them",
        caption: "Team 15 with the IntelliSort prototype",
        objectPosition: "50% 45%",
      },
      {
        src: "/images/projects/intellisort/poster.webp",
        alt: "IntelliSort project poster covering the introduction, purpose, methodology and limitations",
        caption: "The project poster. Student numbers are redacted.",
      },
    ],
    technologies: [
      "ESP32",
      "IR Sensors",
      "Weight Sensors",
      "Motors",
      "Conveyor System",
      "Telegram",
    ],
    features: [
      {
        title: "Object detection",
        text: "An infrared sensor detects a box on the conveyor belt.",
      },
      {
        title: "Weight measurement",
        text: "The box moves to the weight sensor to be measured.",
      },
      {
        title: "Threshold sorting",
        text: "Heavier than the threshold sorts left. Everything else sorts right.",
      },
      {
        title: "Object clearance",
        text: "The next box does not enter until the current one is sorted.",
      },
      {
        title: "Automatic shutdown",
        text: "The system powers off after a period of inactivity.",
      },
      {
        title: "Telegram reporting",
        text: "Reports are sent through Telegram.",
      },
    ],
    caseStudy: {
      accent: "signal",
      overview: [
        {
          heading: "The project",
          text: "A first-year hardware engineering project at KDU, designed and built collaboratively by the five members of Team 15.",
        },
        {
          heading: "The purpose",
          text: "Automate sorting by product weight, to reduce manual intervention and human error.",
        },
      ],
      safeguards: {
        heading: "Known limitations",
        items: [
          "Sorts by weight only",
          "Not suited to irregularly shaped or unstable objects",
          "Needs smooth, clean conveyor operation",
          "Performance drops when heavily loaded or used continuously",
        ],
      },
    },
  },
  {
    id: "unicare-ai",
    title: "UniCare AI",
    subtitle: "Ontology-Based University RAG Assistant",
    category: "Artificial Intelligence / RAG / Knowledge Engineering",
    description:
      "An AI-powered student support chatbot for KDU that combines retrieval-augmented generation, semantic search and ontology-based knowledge representation to answer academic and student-support questions.",
    githubUrl: "https://github.com/tharushawicky/UniCareAI",
    images: [
      {
        src: "/images/projects/unicare-ai/chatbot-home.webp",
        alt: "UniCare AI home screen: a navy sidebar with support areas, a “How can I help you today?” banner, four topic cards and a chat box",
        caption: "The UniCare AI home screen",
        width: 780,
        height: 370,
      },
    ],
    technologies: [
      "RAG",
      "Python",
      "Streamlit",
      "Ollama",
      "Llama 3.2",
      "ChromaDB",
      "Nomic Embed Text",
      "RDFLib",
      "OWL",
      "SPARQL",
      "Protégé",
    ],
    highlights: ["Python", "Streamlit", "Ollama", "ChromaDB", "RAG"],
    features: [
      {
        title: "Academic answers",
        text: "Covers academic regulations, examination procedures and university policies.",
      },
      {
        title: "Student support",
        text: "Supports GPA calculations, student wellbeing and career guidance.",
      },
      {
        title: "Faculty validation",
        text: "Checks academic answers against the student’s faculty.",
      },
      {
        title: "Conversational memory",
        text: "Keeps the context of a conversation across questions.",
      },
      {
        title: "Source citations",
        text: "Shows where an answer came from, so it can be checked.",
      },
      {
        title: "Privacy safeguards",
        text: "Gives sensitive queries dedicated handling.",
      },
    ],
    caseStudy: {
      accent: "signal",
      overview: [
        {
          heading: "The problem",
          text: "KDU students have questions that span academic regulations, exams and university policies, and the right answer can depend on their faculty.",
        },
        {
          heading: "The approach",
          text: "The assistant pairs semantic search with an ontology, so it can draw on both similar passages and explicit relationships before it writes an answer and cites its sources.",
        },
      ],
      evaluation: {
        note: "Development evaluation on 15 test queries. Not a production benchmark.",
        results: [
          {
            title: "Answer correctness",
            value: "86.67%",
            note: "Up from 66.67% across 15 development test queries.",
            before: 66.67,
            after: 86.67,
          },
          {
            title: "Average response time",
            value: "≈\u200945% lower",
            note: "Approximate reduction during development.",
            before: 100,
            after: 55,
          },
        ],
      },
    },
  },
  {
    id: "mediassist-ai",
    title: "MediAssist AI",
    githubUrl:
      "https://github.com/tharushawicky/MediAssist-AI-AI-Powered-Emergency-Medical-Assistant...",
    category: "Artificial Intelligence / Multi-Agent Systems",
    description:
      "An AI-powered emergency medical assistance web application that coordinates five specialized agents to provide educational health information, emergency guidance and medical document summarization.",
    technologies: [
      "Python",
      "Streamlit",
      "Google Gemini API",
      "Google ADK",
      "Multi-Agent Architecture",
      "Text-to-Speech",
    ],
    features: [
      {
        title: "Emergency risk triage",
        text: "Classifies emergency risk as low, medium or high.",
      },
      {
        title: "Symptom analysis",
        text: "Explains symptoms for educational purposes. It does not diagnose.",
      },
      {
        title: "First-aid guidance",
        text: "Gives step-by-step first aid with audio.",
      },
      {
        title: "Drug safety",
        text: "Provides drug safety references.",
      },
      {
        title: "Report summaries",
        text: "Summarizes medical reports.",
      },
      {
        title: "Two ways to run",
        text: "Supports online Gemini AI and an offline knowledge-base demonstration.",
      },
    ],
    caseStudy: {
      accent: "pulse",
      overview: [
        {
          heading: "The problem",
          text: "An emergency raises several different questions at once: how serious it is, what to do first, and whether a medicine is safe.",
        },
        {
          heading: "The approach",
          text: "MediAssist gives each question to a specialized agent and coordinates the five of them with Google ADK, inside one web app.",
        },
      ],
      safeguards: {
        heading: "Safeguards",
        items: [
          "Non-diagnostic disclaimers",
          "Patient-safety safeguards",
          "Educational use only. Not clinically validated or certified.",
        ],
      },
    },
  },
  {
    id: "moodquest",
    title: "MoodQuest",
    category: "Artificial Intelligence",
    description:
      "An interactive story game. Pick a hero and a mood, and Amazon Nova writes a five-round adventure that every choice reshapes.",
    githubUrl: "https://github.com/tharushawicky/MoodQuest-MVP-",
    demoUrl: "https://mood-quest-mvp.vercel.app",
    images: [
      {
        src: "/images/projects/moodquest/home.webp",
        alt: "MoodQuest start screen",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Amazon Bedrock Nova Lite"],
  },
  {
    id: "wastewise",
    title: "WasteWise",
    category: "Platforms",
    description:
      "A community platform for reporting waste and recycling problems and following their cleanup in real time. A university research project.",
    githubUrl: "https://github.com/tharushawicky/WasteWise",
    demoUrl: "https://wastewise-coral.vercel.app",
    images: [
      {
        src: "/images/projects/wastewise/home.webp",
        alt: "WasteWise home page",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
  },
  {
    id: "kapruka-agent",
    title: "Kapruka Shopping Agent",
    category: "Artificial Intelligence",
    description:
      "An AI shopping assistant that finds gifts in Kapruka’s live catalogue over MCP. Built for the Kapruka MCP Hackathon.",
    githubUrl: "https://github.com/tharushawicky/kapruka-shopping-agent",
    demoUrl: "https://kapruka-shopping-agent1.vercel.app",
    images: [
      {
        src: "/images/projects/kapruka-agent/chat.webp",
        alt: "Kapruka Shopping Agent chat screen",
      },
    ],
    technologies: ["Next.js", "TypeScript", "MCP", "Tailwind CSS"],
  },
  {
    id: "smartattend",
    title: "SmartAttend",
    category: "Platforms",
    description:
      "Student attendance platform with QR code check-in and separate views for admins, teachers and students.",
    githubUrl: "https://github.com/tharushawicky/student-attendance-system",
    technologies: ["Next.js", "TypeScript", "Prisma", "SQLite"],
  },
  {
    id: "gov-mate-ai",
    title: "Gov Mate AI",
    category: "Artificial Intelligence",
    description: "AI-powered Sri Lankan government services assistant.",
    technologies: [],
  },
  {
    id: "nexus-peopleops-ai",
    title: "Nexus PeopleOps AI",
    category: "Artificial Intelligence",
    description:
      "AI-powered human resources platform with human-in-the-loop decision workflows.",
    technologies: [],
  },
];

/** A project is featured, and gets its own page, when it has a case study. */
export type FeaturedProject = Project & { caseStudy: ProjectCaseStudy };

export const featuredProjects = projects.filter(
  (p): p is FeaturedProject => p.caseStudy !== undefined,
);
/** Deployed projects get a card with a live preview. */
export const demoProjects = projects.filter(
  (p): p is Project & { demoUrl: string } => !p.caseStudy && !!p.demoUrl,
);
export const otherProjects = projects.filter((p) => !p.caseStudy && !p.demoUrl);
