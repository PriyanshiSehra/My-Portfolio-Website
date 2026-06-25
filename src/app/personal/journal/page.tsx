import PageTransition from "@/components/layout/PageTransition";
import JournalPreview from "@/components/personal/JournalPreview";

export const metadata = {
  title: "Journal — Priyanshi Sehra",
  description: "Thoughts, reflections, and stories from the journey.",
};

export default function JournalPage() {
  return (
    <PageTransition>
      <div className="pt-24">
        <JournalPreview />
      </div>
    </PageTransition>
  );
}
