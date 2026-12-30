/**
 * Concept diagrams for the featured projects. They are drawn from each
 * project's documented features and stack. They are not screenshots.
 * x/y are percentages for wide screens, mx/my for narrow ones.
 */
export type DiagramNode = {
  id: string;
  label: string;
  tech?: string;
  text: string;
  x: number;
  y: number;
  mx: number;
  my: number;
  main?: boolean;
};
export type Diagram = {
  id: string;
  title: string;
  nodes: DiagramNode[];
  edges: [string, string][];
};

export const ragPipeline: Diagram = {
  id: "pipeline",
  title: "Retrieval pipeline",
  nodes: [
    {
      id: "ask",
      label: "Question",
      tech: "Streamlit",
      text: "A student asks in plain language through the Streamlit interface. Conversational memory carries the context of earlier questions.",
      x: 10,
      y: 50,
      mx: 50,
      my: 8,
    },
    {
      id: "semantic",
      label: "Semantic search",
      tech: "Nomic Embed Text, ChromaDB",
      text: "Nomic Embed Text turns text into vectors, and ChromaDB finds the passages closest in meaning to the question.",
      x: 34,
      y: 22,
      mx: 25,
      my: 33,
    },
    {
      id: "ontology",
      label: "Ontology query",
      tech: "OWL, RDFLib, SPARQL",
      text: "University knowledge is modelled in OWL with Protégé. RDFLib and SPARQL query the explicit relationships that similarity alone can miss.",
      x: 34,
      y: 78,
      mx: 75,
      my: 33,
    },
    {
      id: "generate",
      label: "Generation",
      tech: "Llama 3.2 on Ollama",
      text: "Llama 3.2, served by Ollama, writes the answer from the retrieved context.",
      x: 58,
      y: 50,
      mx: 50,
      my: 56,
      main: true,
    },
    {
      id: "check",
      label: "Safeguards",
      tech: "Faculty validation",
      text: "Faculty-specific academic validation, privacy safeguards and sensitive-query handling apply to what the student sees.",
      x: 76,
      y: 22,
      mx: 25,
      my: 78,
    },
    {
      id: "answer",
      label: "Cited answer",
      tech: "With sources",
      text: "The student gets an answer with source citations, so it can be checked.",
      x: 90,
      y: 60,
      mx: 74,
      my: 90,
    },
  ],
  edges: [
    ["ask", "semantic"],
    ["ask", "ontology"],
    ["semantic", "generate"],
    ["ontology", "generate"],
    ["generate", "check"],
    ["check", "answer"],
  ],
};

export const ragConcepts: Diagram = {
  id: "concepts",
  title: "Knowledge graph",
  nodes: [
    {
      id: "core",
      label: "University ontology",
      text: "The ontology represents university knowledge as concepts and relationships, so the assistant can follow links between topics as well as match text.",
      x: 50,
      y: 50,
      mx: 50,
      my: 46,
      main: true,
    },
    {
      id: "reg",
      label: "Regulations",
      text: "Answers questions about academic regulations, with faculty-specific validation.",
      x: 30,
      y: 26,
      mx: 24,
      my: 27,
    },
    {
      id: "exam",
      label: "Exams",
      text: "Answers questions about exams.",
      x: 52,
      y: 13,
      mx: 74,
      my: 22,
    },
    {
      id: "policy",
      label: "Policies",
      text: "Answers questions about university policies.",
      x: 73,
      y: 27,
      mx: 78,
      my: 34,
    },
    {
      id: "gpa",
      label: "GPA calculation",
      text: "Supports GPA calculations.",
      x: 82,
      y: 56,
      mx: 70,
      my: 58,
    },
    {
      id: "well",
      label: "Student wellbeing",
      text: "Supports wellbeing questions, alongside sensitive-query handling and privacy safeguards.",
      x: 25,
      y: 74,
      mx: 33,
      my: 69,
    },
    {
      id: "career",
      label: "Career guidance",
      text: "Supports students with career guidance.",
      x: 57,
      y: 85,
      mx: 66,
      my: 80,
    },
    {
      id: "faculty",
      label: "Faculty validation",
      text: "Checks academic answers against the student's faculty.",
      x: 13,
      y: 42,
      mx: 31,
      my: 14,
    },
    {
      id: "cite",
      label: "Source citations",
      text: "Answers cite their sources.",
      x: 86,
      y: 13,
      mx: 68,
      my: 5,
    },
    {
      id: "sensitive",
      label: "Sensitive queries",
      text: "Sensitive queries get dedicated handling, supported by privacy safeguards.",
      x: 13,
      y: 90,
      mx: 33,
      my: 92,
    },
  ],
  edges: [
    ["core", "reg"],
    ["core", "exam"],
    ["core", "policy"],
    ["core", "gpa"],
    ["core", "well"],
    ["core", "career"],
    ["reg", "faculty"],
    ["reg", "cite"],
    ["exam", "cite"],
    ["policy", "cite"],
    ["well", "sensitive"],
  ],
};

const mediAgents: DiagramNode[] = [
  {
    id: "triage",
    label: "Risk triage",
    tech: "Low, medium or high",
    text: "Assesses emergency risk and classifies it as low, medium or high.",
    x: 29,
    y: 76,
    mx: 26,
    my: 45,
  },
  {
    id: "symptom",
    label: "Symptom analysis",
    tech: "Educational",
    text: "Explains symptoms for educational purposes. It does not diagnose.",
    x: 15,
    y: 48,
    mx: 74,
    my: 45,
  },
  {
    id: "aid",
    label: "First aid",
    tech: "Spoken guidance",
    text: "Walks through first aid step by step, with spoken guidance through text-to-speech.",
    x: 50,
    y: 91,
    mx: 26,
    my: 63,
  },
  {
    id: "drug",
    label: "Drug safety",
    tech: "References",
    text: "Provides drug safety references.",
    x: 71,
    y: 76,
    mx: 74,
    my: 63,
  },
  {
    id: "report",
    label: "Report summary",
    tech: "Medical reports",
    text: "Summarizes medical reports.",
    x: 85,
    y: 48,
    mx: 50,
    my: 86,
  },
];

export function mediDiagram(mode: "online" | "offline"): Diagram {
  return {
    id: "agents-" + mode,
    title: mode === "online" ? "Online" : "Offline demo",
    nodes: [
      mode === "online"
        ? {
            id: "source",
            label: "Gemini",
            tech: "Online AI",
            text: "Online, the assistant uses Google's Gemini API.",
            x: 16,
            y: 13,
            mx: 50,
            my: 7,
          }
        : {
            id: "source",
            label: "Knowledge base",
            tech: "Offline demo",
            text: "Offline, a knowledge-base demo stands in for the online model.",
            x: 16,
            y: 13,
            mx: 50,
            my: 7,
          },
      {
        id: "core",
        label: "Coordinator",
        tech: "Google ADK",
        text: "Google ADK coordinates the five specialized agents. Select any of them to see what it covers.",
        x: 50,
        y: 13,
        mx: 50,
        my: 25,
        main: true,
      },
      ...mediAgents,
    ],
    edges: [
      ["source", "core"],
      ...mediAgents.map((a): [string, string] => ["core", a.id]),
    ],
  };
}
