import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[var(--color-text)]">
      <Header />
      <main className="flex-1 py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--color-text)]">Our Portfolio</h1>
          <p className="text-lg max-w-2xl mx-auto text-[var(--color-muted)]">
            Diverse Assets, Unified Vision — Our portfolio spans multiple asset classes, each strategically selected to deliver sustainable returns and community value.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-[#e8e3de] rounded-lg overflow-hidden shadow-sm relative flex items-center justify-center border border-[#b86346] text-[#2d2522] font-mono">
              [IMAGE: portfolio-{i}.jpg]
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
