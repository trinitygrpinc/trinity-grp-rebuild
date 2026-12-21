import type { Metadata } from "next";
import Header from "../../components/layout/Header";
import PortfolioPage from "../../components/PortfolioPage";

export const metadata: Metadata = {
  title: "Portfolio | 3inity Group Inc",
  description:
    "Restored homes for sale and rentals across West Hartford, CT and Charlotte, NC",
};

export default function PortfolioPageRoute() {
  return (
    <div className="flex flex-col min-h-screen bg-[#111916] text-[#F3EFE8]">
      <Header />
      <main className="flex-1 relative z-20 pt-20">
        <PortfolioPage />
      </main>
    </div>
  );
}