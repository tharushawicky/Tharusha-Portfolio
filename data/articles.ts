/** Public RSS feed. The newest four articles are read from it at build time. */
export const mediumFeed =
  "https://medium.com/feed/@tharushawickramaarachchi2003";

/** Public DEV API for the articles published on dev.to. */
export const devFeed =
  "https://dev.to/api/articles?username=tharusha_wickramaarachchi&per_page=6";

export const writingIntro =
  "I write beginner-friendly technology articles and practical guides on Medium and DEV, simplifying complex technical concepts through accessible explanations and hands-on learning.";

export type Article = {
  /** The code at the end of the article's address. */
  id: string;
  title: string;
  source: "medium" | "devto";
  href: string;
  /** YYYY-MM-DD */
  published: string;
  excerpt: string;
  topics: string[];
  /** Image under /public. Also used when the feed supplies the article. */
  cover?: string;
  /** For example "5 min read". Only shown when set. */
  readingTime?: string;
};

/**
 * Shown for a site that cannot be reached during a build. Copied from the
 * feeds. An empty list shows links to the profiles instead.
 */
export const savedArticles: Article[] = [
  {
    id: "5390049",
    source: "devto",
    title:
      "Docker Finally Made Sense to Me: A Beginner's Guide to Containers 🐳",
    href: "https://dev.to/tharusha_wickramaarachchi/docker-finally-made-sense-to-me-a-beginners-guide-to-containers-39o",
    published: "2026-12-28",
    excerpt:
      "Have you ever heard a developer say, “But it works on my machine!” When I started learning…",
    topics: ["docker", "devops", "tutorial"],
    cover: "/images/writing/docker-containers.webp",
    readingTime: "6 min read",
  },
  {
    id: "68813fa37e1a",
    source: "medium",
    title: "From Zero to Serverless: A Beginner’s Hands-On Guide to AWS Lambda",
    href: "https://medium.com/@tharushawickramaarachchi2003/from-zero-to-serverless-a-beginners-hands-on-guide-to-aws-lambda-68813fa37e1a",
    published: "2026-08-20",
    excerpt:
      "When I first started learning cloud computing, one of the concepts that seemed difficult was running applications without managing a traditional server. This is where serverless computing…",
    topics: ["aws-lambda", "serverless", "aws-builder"],
    cover: "/images/writing/aws-lambda.webp",
  },
  {
    id: "7f0f27ea2821",
    source: "medium",
    title:
      "RAG (Retrieval-Augmented Generation) කියන්නේ මොකක්ද? ChatGPT වගේ AI වල “රහස” සරලව තේරුම් ගමු!",
    href: "https://medium.com/@tharushawickramaarachchi2003/rag-retrieval-augmented-generation-%E0%B6%9A%E0%B7%92%E0%B6%BA%E0%B6%B1%E0%B7%8A%E0%B6%B1%E0%B7%9A-%E0%B6%B8%E0%B7%9C%E0%B6%9A%E0%B6%9A%E0%B7%8A%E0%B6%AF-chatgpt-%E0%B7%80%E0%B6%9C%E0%B7%9A-ai-%E0%B7%80%E0%B6%BD-%E0%B6%BB%E0%B7%84%E0%B7%83-%E0%B7%83%E0%B6%BB%E0%B6%BD%E0%B7%80-%E0%B6%AD%E0%B7%9A%E0%B6%BB%E0%B7%94%E0%B6%B8%E0%B7%8A-%E0%B6%9C%E0%B6%B8%E0%B7%94-7f0f27ea2821",
    published: "2026-08-05",
    excerpt:
      "ChatGPT, Claude, Gemini වගේ AI tools වලට අපේම PDF, Documents, Company Policies, Research Papers දීලා ඒවාට අනුව පිළිතුරු ලබාගන්න පුළුවන් කියලා අහල තියෙනවද? ඒක කරන්නෙ RAG (Retrieval-Augmented…",
    topics: ["agentic-rag", "chatgpt", "vector-database"],
  },
  {
    id: "6769bb48f162",
    source: "medium",
    title:
      "Vector Database කියන්නේ මොකක්ද? SQL Database වලට වඩා වෙනස් වෙන්නේ කොහොමද?",
    href: "https://medium.com/@tharushawickramaarachchi2003/vector-database-%E0%B6%9A%E0%B7%92%E0%B6%BA%E0%B6%B1%E0%B7%8A%E0%B6%B1%E0%B7%9A-%E0%B6%B8%E0%B7%9C%E0%B6%9A%E0%B6%9A%E0%B7%8A%E0%B6%AF-sql-database-%E0%B7%80%E0%B6%BD%E0%B6%A7-%E0%B7%80%E0%B6%A9%E0%B7%8F-%E0%B7%80%E0%B7%99%E0%B6%B1%E0%B7%83%E0%B7%8A-%E0%B7%80%E0%B7%99%E0%B6%B1%E0%B7%8A%E0%B6%B1%E0%B7%9A-%E0%B6%9A%E0%B7%9C%E0%B7%84%E0%B7%9C%E0%B6%B8%E0%B6%AF-6769bb48f162",
    published: "2026-08-05",
    excerpt:
      "AI එක්ක වැඩ කරන්න පටන් ගත්තම හැමතැනම ඇහෙන වචනයක් තමයි Vector Database. Pinecone, ChromaDB, Weaviate, Milvus… මේවා මොනවද? ඇයි AI applications වල මේවා මෙච්චර popular වෙලා තියෙන්නේ? අද අපි ඒක…",
    topics: ["vector-database", "sql", "ai"],
  },
];
