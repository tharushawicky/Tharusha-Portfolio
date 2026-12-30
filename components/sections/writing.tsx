import { ArrowUpRight } from "lucide-react";
import { writingIntro } from "@/data/articles";
import { social } from "@/data/social-links";
import { getArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/shared/article-card";
import { BrandIcon } from "@/components/shared/brand-icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const profiles = [
  { id: "medium", label: "More on Medium" },
  { id: "devto", label: "More on DEV" },
] as const;

function AllArticles() {
  return (
    <div className="flex flex-wrap gap-3">
      {profiles.map(({ id, label }) => (
        <Button key={id} asChild variant="outline">
          <a href={social[id]} target="_blank" rel="noopener noreferrer">
            <BrandIcon name={id} /> {label}
            <span className="sr-only">, opens in a new tab</span>
            <ArrowUpRight
              className="group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Button>
      ))}
    </div>
  );
}

export async function Writing() {
  const [lead, ...rest] = await getArticles();
  return (
    <section id="writing" tabIndex={-1} className="wrap section">
      <SectionHeading title="Writing & Guides">
        <p className="max-w-[56ch] leading-relaxed text-muted-foreground">
          {writingIntro}
        </p>
      </SectionHeading>
      {lead ? (
        <>
          <ArticleCard article={lead} lead />
          {rest.length > 0 && (
            <div
              className={cn(
                "mt-4 grid gap-4 md:grid-cols-2",
                rest.length > 2 && "lg:grid-cols-3",
              )}
            >
              {rest.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
          <div className="mt-8">
            <AllArticles />
          </div>
        </>
      ) : (
        <div className="spot flex flex-wrap items-center gap-8 rounded-card border bg-surface p-8 md:p-12">
          <BrandIcon name="medium" className="size-16 text-primary" />
          <p className="subtitle mr-auto max-w-[24ch]">
            Read my articles and guides on Medium and DEV
          </p>
          <AllArticles />
        </div>
      )}
    </section>
  );
}
