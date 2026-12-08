import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DEFAULT_ARTICLES } from "@/data/articles";

const latestArticles = DEFAULT_ARTICLES.slice(0, 3);

export default function RecentArticles() {
  return (
    <section
      aria-label="Recent articles"
      className="site-container section-space"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl tracking-[-0.02em] text-[#191b1c] md:text-4xl">
          Articles
        </h2>
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#345c7d] transition-colors hover:text-[#191b1c]"
        >
          All articles
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-6 divide-y divide-black/10">
        {latestArticles.map((article) => (
          <Link
            key={article.id}
            href={`/articles/${article.slug}`}
            className="group grid gap-3 py-4 transition-colors md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8"
          >
            <span className="text-xs text-[#5f6870]">
              {article.publishedAt} · {article.readTime}
            </span>

            <div>
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                {article.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5f6870]">
                {article.excerpt}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-sm font-medium text-[#5f6870] transition-colors group-hover:text-[#191b1c]">
              Read
              <ArrowUpRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
