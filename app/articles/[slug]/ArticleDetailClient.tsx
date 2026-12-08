"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Article } from "@/data/articles";

interface ArticleDetailClientProps {
  article: Article;
  previousArticle: Article | null;
  nextArticle: Article | null;
}

export default function ArticleDetailClient({
  article,
  previousArticle,
  nextArticle,
}: ArticleDetailClientProps) {
  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#191b1c]">
      <article className="site-container page-space">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5f6870] transition-colors hover:text-[#191b1c]"
        >
          <ArrowLeft size={15} />
          Back to articles
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <p className="text-xs font-medium text-[#345c7d]">
            {article.category} · {article.publishedAt} · {article.readTime}
          </p>

          <h1 className="mt-3 max-w-4xl font-display text-[clamp(36px,5.5vw,64px)] leading-[1.04] tracking-[-0.03em] text-[#191b1c]">
            {article.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4f555b] md:text-lg">
            {article.subtitle}
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-black/10 bg-black/5">
            <img
              src={article.coverImage}
              alt={article.title}
              className="aspect-[16/8] w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="border-t border-black/10 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#191b1c]">
                Key Takeaways
              </p>

              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5f6870]">
                {article.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>— {takeaway}</li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-8 pb-4">
            {article.sections.map((section) => (
              <section
                key={section.heading}
                className="border-t border-black/10 pt-6 first:border-t-0 first:pt-0"
              >
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#191b1c]">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#4f555b]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#4f555b]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>— {bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>

        <nav
          aria-label="Article navigation"
          className="mt-8 grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2"
        >
          {previousArticle && (
            <Link
              href={`/articles/${previousArticle.slug}`}
              className="group block py-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5f6870]">
                <ArrowLeft size={14} />
                Previous Article
              </span>
              <p className="mt-2 text-lg font-semibold text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                {previousArticle.title}
              </p>
            </Link>
          )}

          {nextArticle && (
            <Link
              href={`/articles/${nextArticle.slug}`}
              className="group block py-2 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5f6870]">
                Next Article
                <ArrowRight size={14} />
              </span>
              <p className="mt-2 text-lg font-semibold text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                {nextArticle.title}
              </p>
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
