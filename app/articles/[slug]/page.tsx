import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DEFAULT_ARTICLES,
  getAdjacentArticles,
  getArticleBySlug,
} from "@/data/articles";
import ArticleDetailClient from "./ArticleDetailClient";

export function generateStaticParams() {
  return DEFAULT_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found | Sujal Stha" };
  }

  return {
    title: `${article.title} | Sujal Stha`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { previousArticle, nextArticle } = getAdjacentArticles(slug);

  return (
    <ArticleDetailClient
      article={article}
      previousArticle={previousArticle}
      nextArticle={nextArticle}
    />
  );
}
