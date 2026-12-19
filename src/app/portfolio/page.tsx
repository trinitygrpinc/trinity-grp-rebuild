import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { siteMedia } from "../../data/site-media";
import Image from "next/image";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-terracotta)] text-white border-4 border-emerald-500">
      <div className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest text-center">Route: /portfolio</div>
      <Header />
      <main className="flex-1 py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h1>
          <p className="text-lg max-w-2xl mx-auto text-zinc-200">
            Diverse Assets, Unified Vision — Our portfolio spans multiple asset classes, each strategically selected to deliver sustainable returns and community value.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteMedia.portfolio.map((img, i) => (
            <div key={i} className="aspect-square bg-white/10 rounded-lg overflow-hidden shadow-lg relative group">
              <Image
                src={img}
                alt={`Portfolio Project ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
