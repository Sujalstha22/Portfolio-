import type { Metadata } from "next";
import ArticlesClient from "./ArticlesClient";

export const metadata: Metadata = {
  title: "Articles | Sujal Stha",
  description:
    "Articles and engineering notes on frontend craft, restrained motion, UI systems, and Next.js by Sujal Stha.",
};

export default function ArticlesPage() {
  return <ArticlesClient />;
}
