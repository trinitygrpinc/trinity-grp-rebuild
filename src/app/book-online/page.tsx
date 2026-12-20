import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function BookOnlinePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Banner */}
        <div className="relative h-[400px] w-full bg-[#2d2522] flex items-center justify-center border border-[#b86346] text-[#e8e3de] font-mono">
          [IMAGE: hero-construction.jpg]
        </div>

        {/* Nothing to book banner */}
        <div className="bg-[#b86346] py-16 px-6">
          <div className="max-w-4xl mx-auto bg-white/10 border border-white/20 p-12 text-center text-white rounded-lg">
            <h2 className="text-2xl font-bold">Nothing to book right now. Check back soon.</h2>
          </div>
        </div>

        {/* Before & After */}
        <section className="py-20 px-6 bg-[#e8e3de] text-[#2d2522]">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Before & After</h2>
            <p className="mb-12 text-[#2d2522]/80 max-w-2xl mx-auto">
              See the remarkable transformations we've achieved. Every project tells a story of vision, craftsmanship, and dedication to excellence.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Design", text: "Discover our innovative design solutions tailored to enhance the functionality and aesthetics of your property. Let us create a space that reflects your unique style." },
                { title: "Residential", text: "Experience seamless construction services that ensure quality craftsmanship and attention to detail. From concept to completion, we are committed to delivering excellence." },
                { title: "Commercial", text: "Schedule a consultation with our real estate development specialists to discuss your project requirements and receive personalized recommendations. Let's turn your ideas into reality." }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-white rounded-full mb-6 overflow-hidden relative border border-[#2d2522] flex items-center justify-center font-mono text-xs">
                    [IMAGE: hero-construction.jpg]
                  </div>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-sm text-[#2d2522]/80 leading-relaxed">{item.text}</p>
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
