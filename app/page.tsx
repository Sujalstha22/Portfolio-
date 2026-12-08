import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import About from "@/components/home/about";
import TechStack from "@/components/home/TechStack";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Resume from "@/components/home/resume";
import RecentArticles from "@/components/home/RecentArticles";

export const metadata: Metadata = {
  title: "Home | Sujal Stha — Frontend Developer",
  description:
    "Frontend developer portfolio of Sujal Stha focusing on motion, clarity, and smooth user experiences.",
};

export default function HomePage() {
  return (
    <div className="bg-[#f3f3f1] text-[#191b1c]">
      <Hero />
      <About />
      <TechStack />
      <FeaturedProjects />
      <Resume />
      <RecentArticles />
    </div>
  );
}
