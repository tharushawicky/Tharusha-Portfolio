import {
  devFeed,
  mediumFeed,
  savedArticles,
  type Article,
} from "@/data/articles";

const LIMIT = 4;
const WORDS_PER_MINUTE = 220;
const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&(?:#(\d+)|(\w+));/g, (all, code, name) =>
      code ? String.fromCodePoint(Number(code)) : (entities[name] ?? all),
    )
    .replace(/\s+/g, " ")
    .trim();

function tag(xml: string, name: string) {
  const match = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return (match?.[1] ?? "").replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "");
}

function shorten(text: string, max = 190) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;]+$/, "") + "…";
}

/** Medium's own image host. Tracking pixels in the feed never match. */
function coverFrom(content: string) {
  const file = content.match(
    /<img[^>]+src="https:\/\/cdn-images-1\.medium\.com\/[^"]*\/([^"/]+)"/,
  )?.[1];
  return file && "https://miro.medium.com/v2/resize:fit:1024/" + file;
}

function parse(xml: string): Article[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, item]) => {
    const href = tag(item, "link").split("?")[0];
    const title = plain(tag(item, "title"));
    const date = new Date(tag(item, "pubDate"));
    const id = tag(item, "guid").split("/").at(-1) ?? "";
    if (!title || !href.startsWith("https://medium.com/") || isNaN(+date))
      return [];
    const content = tag(item, "content:encoded");
    const words = plain(content.replace(/<\/[^>]+>/g, " ")).split(" ").length;
    const saved = savedArticles.find((a) => a.id === id);
    return {
      id,
      source: "medium" as const,
      title,
      href,
      published: date.toISOString().slice(0, 10),
      excerpt: shorten(
        plain(tag(content, "p")).replace(/^[“"]\s*|\s*[”"]$/g, ""),
      ),
      topics: [...item.matchAll(/<category><!\[CDATA\[(.*?)\]\]><\/category>/g)]
        .map((m) => m[1])
        .slice(0, 3),
      cover: saved?.cover ?? coverFrom(content),
      readingTime:
        saved?.readingTime ??
        Math.max(1, Math.round(words / WORDS_PER_MINUTE)) + " min read",
    };
  });
}

type DevArticle = {
  id: number;
  title: string;
  url: string;
  published_at: string;
  description: string;
  tag_list: string[];
  cover_image: string | null;
  reading_time_minutes: number;
};

function parseDev(json: string): Article[] {
  return (JSON.parse(json) as DevArticle[])
    .filter((a) => a.url.startsWith("https://dev.to/"))
    .map((a) => {
      const saved = savedArticles.find((s) => s.id === String(a.id));
      return {
        id: String(a.id),
        source: "devto",
        title: a.title,
        href: a.url,
        published: a.published_at.slice(0, 10),
        excerpt: saved?.excerpt ?? shorten(plain(a.description)),
        topics: saved?.topics ?? a.tag_list.slice(0, 3),
        cover: saved?.cover ?? a.cover_image ?? undefined,
        readingTime: a.reading_time_minutes + " min read",
      };
    });
}

/** One site's articles, or its saved ones when it cannot be reached. */
async function load(
  source: Article["source"],
  url: string,
  read: (body: string) => Article[],
) {
  try {
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const articles = read(await response.text());
    if (articles.length) return articles;
  } catch (error) {
    console.warn(source + " unavailable, using saved articles.", error);
  }
  return savedArticles.filter((a) => a.source === source);
}

/**
 * The newest articles from Medium and DEV together, refreshed daily after
 * deployment. A build never depends on the network.
 */
export async function getArticles(): Promise<Article[]> {
  const lists = await Promise.all([
    load("medium", mediumFeed, parse),
    load("devto", devFeed, parseDev),
  ]);
  return lists
    .flat()
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, LIMIT);
}
