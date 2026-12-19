import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Image from "next/image";
import { siteMedia } from "../../data/site-media";

export default function BookOnlinePage() {
  return (
    <div className="flex flex-col min-h-screen border-4 border-emerald-500">
      <div className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest text-center">Route: /book-online</div>
      <Header />
      <main className="flex-1">
        {/* Banner */}
        <div className="relative h-[400px] w-full">
          <Image src={siteMedia.heroConstruction} alt="House for sale" fill className="object-cover" />
        </div>

        {/* Nothing to book banner */}
        <div className="bg-[var(--color-terracotta)] py-16 px-6">
          <div className="max-w-4xl mx-auto bg-white/10 border border-white/20 p-12 text-center text-white rounded">
            <h2 className="text-2xl font-bold">Nothing to book right now. Check back soon.</h2>
          </div>
        </div>

        {/* Before & After */}
        <section className="py-20 px-6 bg-[var(--color-terracotta)] text-white">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Before & After</h2>
            <p className="mb-12 text-zinc-200 max-w-2xl mx-auto">
              See the remarkable transformations we've achieved. Every project tells a story of vision, craftsmanship, and dedication to excellence.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Design", text: "Discover our innovative design solutions tailored to enhance the functionality and aesthetics of your property. Let us create a space that reflects your unique style." },
                { title: "Residential", text: "Experience seamless construction services that ensure quality craftsmanship and attention to detail. From concept to completion, we are committed to delivering excellence." },
                { title: "Commercial", text: "Schedule a consultation with our real estate development specialists to discuss your project requirements and receive personalized recommendations. Let's turn your ideas into reality." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-white rounded-full mb-6 overflow-hidden">
                    <Image src={siteMedia.heroConstruction} alt={item.title} width={96} height={96} className="object-cover" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-sm text-zinc-200 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
