import PageTransition from "@/components/layout/PageTransition";
import ProjectGrid from "@/components/professional/ProjectGrid";

export const metadata = {
  title: "Projects — Priyanshi Sehra",
  description: "Browse all projects by Priyanshi Sehra across AI, web development, and more.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="pt-24">
        <ProjectGrid />
      </div>
    </PageTransition>
  );
}
