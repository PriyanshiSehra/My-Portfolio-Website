import PageTransition from "@/components/layout/PageTransition";
import ResumeClient from "./ResumeClient";

export const metadata = {
  title: "Resume — Priyanshi Sehra",
  description: "View and download Priyanshi Sehra's resume.",
};

export default function ResumePage() {
  return (
    <PageTransition>
      <ResumeClient />
    </PageTransition>
  );
}
