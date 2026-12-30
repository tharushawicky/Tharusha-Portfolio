import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./brand-icon";

const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
/** Many articles are in Sinhala, which screen readers need to know. */
const languageOf = (text: string) =>
  /[\u0D80-\u0DFF]/.test(text) ? "si" : undefined;
const sources = { medium: "Medium", devto: "DEV" };
const topicLabel = (topic: string) => topic.replaceAll("-", " ");

/** The article's own image, or its first topic set large when it has none. */
function Cover({ article, lead }: { article: Article; lead: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-card",
        lead
          ? "aspect-[16/9] lg:aspect-auto lg:min-h-[22rem]"
          : "aspect-[16/9]",
      )}
    >
      {article.cover ? (
        <>
          {/* Covers carry text, so they show whole over a soft copy. */}
          <Image
            src={article.cover}
            alt=""
            fill
            sizes="160px"
            className="scale-125 object-cover opacity-60 blur-2xl"
          />
          <Image
            src={article.cover}
            alt=""
            fill
            sizes={
              lead
                ? "(min-width: 1024px) 720px, 92vw"
                : "(min-width: 1024px) 420px, 92vw"
            }
            className="object-contain transition-[scale] duration-1000 ease-out group-hover/article:scale-[1.04]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-end bg-[radial-gradient(80%_110%_at_90%_0%,rgb(52_211_153/0.32),transparent)] p-5"
        >
          <BrandIcon
            name={article.source}
            className="absolute top-5 right-5 size-7 text-primary/70"
          />
          <span className="text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance capitalize">
            {topicLabel(article.topics[0] ?? "article")}
          </span>
        </div>
      )}
    </div>
  );
}

export function ArticleCard({
  article,
  lead = false,
}: {
  article: Article;
  /** The newest article gets a wide card. */
  lead?: boolean;
}) {
  const language = languageOf(article.title);
  return (
    <article
      className={cn(
        "group/article spot flex flex-col overflow-hidden rounded-card border bg-surface transition-colors duration-300 hover:border-border-strong",
        lead && "lg:grid lg:grid-cols-[7fr_5fr]",
      )}
    >
      <Cover article={article} lead={lead} />
      <div
        className={cn(
          "flex grow flex-col p-5",
          lead && "justify-center md:p-8 lg:p-10",
        )}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          {lead && (
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.8125rem] font-medium text-background">
              Latest
            </span>
          )}
          <time dateTime={article.published}>
            {date.format(new Date(article.published))}
          </time>
          {article.readingTime && <span>{article.readingTime}</span>}
          <span className="inline-flex items-center gap-1.5">
            <BrandIcon name={article.source} className="size-3.5" />
            {sources[article.source]}
          </span>
        </p>
        <h3
          lang={language}
          className={cn(
            "mt-3 font-medium",
            lead
              ? "text-[clamp(1.375rem,2.1vw,1.875rem)] tracking-[-0.022em]"
              : "line-clamp-3 text-lg tracking-[-0.015em]",
            language ? "leading-normal tracking-normal" : "leading-snug",
          )}
        >
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0"
          >
            {article.title}
            <span className="sr-only" lang="en">
              , on {sources[article.source]}, opens in a new tab
            </span>
          </a>
        </h3>
        <p
          lang={languageOf(article.excerpt)}
          className={cn(
            "mt-2.5 leading-relaxed text-muted-foreground",
            lead ? "line-clamp-4" : "line-clamp-2 text-[0.9375rem]",
          )}
        >
          {article.excerpt}
        </p>
        {lead && article.topics.length > 0 && (
          <ul aria-label="Topics" className="mt-5 flex flex-wrap gap-2">
            {article.topics.map((topic) => (
              <li key={topic} className="chip">
                {topicLabel(topic)}
              </li>
            ))}
          </ul>
        )}
        <p
          aria-hidden="true"
          className={cn(
            "flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary",
            lead ? "mt-7" : "mt-auto pt-5",
          )}
        >
          Read article
          <ArrowUpRight className="size-4 transition-[translate] duration-300 group-hover/article:translate-x-0.5 group-hover/article:-translate-y-0.5" />
        </p>
      </div>
    </article>
  );
}
