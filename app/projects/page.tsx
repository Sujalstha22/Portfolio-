import ProjectsSection from "@/components/ProjectsSection";

export const metadata = {
  title: "Projects | Sujal Stha",
  description:
    "Selected internship and personal frontend engineering projects by Sujal Stha.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#f3f3f1]">
      <ProjectsSection />
    </div>
  );
}
