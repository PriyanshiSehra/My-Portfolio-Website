import PageTransition from "@/components/layout/PageTransition";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact — Priyanshi Sehra",
  description: "Get in touch with Priyanshi Sehra for collaborations, opportunities, or just to say hi.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <ContactClient />
    </PageTransition>
  );
}
