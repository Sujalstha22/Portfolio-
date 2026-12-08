"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/Button";
import { DEFAULT_ARTICLES } from "@/data/articles";

export default function ArticlesClient() {
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(DEFAULT_ARTICLES.map((article) => article.category)),
    );
    return ["All", ...unique];
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return DEFAULT_ARTICLES;
    return DEFAULT_ARTICLES.filter(
      (article) => article.category === selectedCategory,
    );
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#191b1c]">
      <div className="site-container page-space">
        <div className="flex flex-col gap-5 border-b border-black/10 pb-6 md:flex-row md:items-end md:justify-between">
          <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-[1.02] tracking-[-0.03em] text-[#191b1c]">
            Articles
          </h1>

          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <Button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  variant={isSelected ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </div>

        <section
          aria-label="Articles list"
          className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2"
        >
          {filteredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: Math.min(index * 0.05, 0.2),
              }}
            >
              <Link
                href={`/articles/${article.slug}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-xl border border-black/10 bg-black/5">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-xs text-[#5f6870]">
                    <span className="font-medium text-[#345c7d]">
                      {article.category}
                    </span>
                    {" · "}
                    {article.publishedAt}
                    {" · "}
                    {article.readTime}
                  </p>

                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#191b1c] transition-colors group-hover:text-[#345c7d]">
                      {article.title}
                    </h2>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-[#5f6870] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#191b1c]"
                    />
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#5f6870]">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  );
}
