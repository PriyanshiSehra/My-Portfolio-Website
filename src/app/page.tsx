import HeroSplit from "@/components/landing/HeroSplit";
import LandingBackground from "@/components/landing/LandingBackground";
import PageTransition from "@/components/layout/PageTransition";

export default function Home() {
  return (
    <>
      <LandingBackground />
      <PageTransition>
        <HeroSplit />
      </PageTransition>
    </>
  );
}
