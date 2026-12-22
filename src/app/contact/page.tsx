import type { Metadata } from "next";
import Header from "../../components/layout/Header";
import ContactCardSection from "../../components/ContactCardSection";

export const metadata: Metadata = {
  title: "Contact | 3inity Group Inc",
  description:
    "Reach Trinity Group Inc. in West Hartford, CT and Charlotte, NC. Buying, selling, renovating — residential and commercial opportunities across Connecticut and North Carolina.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#111916] text-[#F3EFE8]">
      <Header />

      <main className="relative z-20">
        <ContactCardSection />
      </main>
    </div>
  );
}
