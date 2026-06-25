import PageTransition from "@/components/layout/PageTransition";
import GalleryGrid from "@/components/personal/GalleryGrid";

export const metadata = {
  title: "Gallery — Priyanshi Sehra",
  description: "A visual scrapbook of moments, memories, and creative work.",
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <div className="pt-24">
        <GalleryGrid />
      </div>
    </PageTransition>
  );
}
