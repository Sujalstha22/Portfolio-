import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DEFAULT_PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import ProjectDetailClient from "./ProjectDetailClient";

export function generateStaticParams() {
  return DEFAULT_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | Sujal Stha" };
  }

  return {
    title: `${project.title} | Sujal Stha`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previousProject, nextProject } = getAdjacentProjects(slug);

  return (
    <ProjectDetailClient
      project={project}
      previousProject={previousProject}
      nextProject={nextProject}
    />
  );
}
