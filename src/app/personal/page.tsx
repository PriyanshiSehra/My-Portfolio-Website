import PageTransition from "@/components/layout/PageTransition";
import PersonalHero from "@/components/personal/PersonalHero";
import PersonalBackground from "@/components/personal/PersonalBackground";
import AboutPersonal from "@/components/personal/AboutPersonal";
import GalleryGrid from "@/components/personal/GalleryGrid";
import InterestSection from "@/components/personal/InterestCard";
import JournalPreview from "@/components/personal/JournalPreview";
import PersonalContact from "@/components/personal/PersonalContact";

export const metadata = {
  title: "Personal — Priyanshi Sehra",
  description: "Discover the person behind the code — music, dance, art, and life beyond the terminal.",
};

export default function PersonalPage() {
  return (
    <PageTransition>
      <PersonalBackground />
      <div className="relative z-10">
        <PersonalHero />
        <AboutPersonal />
        <GalleryGrid />
        <InterestSection />
        <JournalPreview />
        <PersonalContact />
      </div>
    </PageTransition>
  );
}
