import PageTransition from "@/components/layout/PageTransition";
import ProHero from "@/components/professional/ProHero";
import ProBackground from "@/components/professional/ProBackground";
import AboutPro from "@/components/professional/AboutPro";
import SkillsVisualization from "@/components/professional/SkillsVisualization";
import ProjectGrid from "@/components/professional/ProjectGrid";
import ExperienceTimeline from "@/components/professional/ExperienceTimeline";
import AchievementStats from "@/components/professional/AchievementStats";
import Link from "next/link";

export const metadata = {
  title: "Professional — Priyanshi Sehra",
  description: "Explore Priyanshi Sehra's professional journey — projects, skills, experience, and achievements.",
};

export default function ProfessionalPage() {
  return (
    <PageTransition>
      <ProBackground />
      <div className="relative z-10">
        <ProHero />
        <AboutPro />
        <SkillsVisualization />
        <ProjectGrid />
        <ExperienceTimeline />
        <AchievementStats />

        <section className="py-24 px-6 text-center">
          <h2 className="text-3xl font-display font-bold mb-4">
            Want to work together?
          </h2>
          <p className="text-text-secondary mb-8 max-w-md mx-auto font-light">
            I&apos;m always open to interesting opportunities, collaborations, and
            conversations.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-pro text-bg font-display font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </Link>
        </section>
      </div>
    </PageTransition>
  );
}
