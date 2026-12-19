import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { siteMedia } from "../data/site-media";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen border-4 border-emerald-500">
      <div className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest text-center">Route: /</div>
      <Header />

      {/* Terracotta Investing in Tomorrow Banner */}
      <section className="bg-[var(--color-terracotta-banner)] text-white py-3 px-6 text-center font-medium">
        Investing in Tomorrow
      </section>

      {/* Split Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[500px] max-h-[700px]">
        <div className="relative min-h-[400px] h-full">
          <Image
            src={siteMedia.heroConstruction}
            alt="Construction and planning"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="bg-[var(--color-card-bg)] p-12 flex flex-col justify-center items-start text-black">
          <span className="bg-[var(--color-dark-pill)] text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Transforming
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Revive, Restore, Renew: Transforming Homes, Transforming Lives
          </h1>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/portfolio"
              className="bg-[var(--color-dark-pill)] text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Explore Our Portfolio
            </Link>
            <Link
              href="/book-online"
              className="border border-black text-black px-6 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Our Expertise Band */}
      <section className="py-20 px-6 bg-[var(--color-sand-light)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Expertise</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We bring vision, precision, and dedication to every project. From residential revivals to strategic acquisitions and community partnerships, Trinity Group Inc delivers excellence.
            </p>
            {/* Send Us a Message Form Stub */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-4">Send Us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First name" className="p-3 border rounded border-gray-300 w-full" />
                  <input type="text" placeholder="Last name" className="p-3 border rounded border-gray-300 w-full" />
                </div>
                <input type="email" placeholder="Email" className="p-3 border rounded border-gray-300 w-full" />
                <input type="text" placeholder="Address" className="p-3 border rounded border-gray-300 w-full" />
                <input type="tel" placeholder="Phone" className="p-3 border rounded border-gray-300 w-full" />
                <textarea placeholder="Additional information" rows={4} className="p-3 border rounded border-gray-300 w-full"></textarea>
                <button type="submit" className="bg-[var(--color-dark-pill)] text-white px-6 py-3 rounded-full font-medium w-full">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <Image
              src={siteMedia.portrait}
              alt="Team member"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Projects 2x2 Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[var(--color-sand)] p-8 rounded-lg min-h-[250px] flex flex-col justify-end">
            <h3 className="text-2xl font-bold mb-2">Homes</h3>
            <p>Revitalizing residential properties for modern living.</p>
          </div>
          <div className="bg-[var(--color-sand)] p-8 rounded-lg min-h-[250px] flex flex-col justify-end">
            <h3 className="text-2xl font-bold mb-2">Commercial</h3>
            <p>Strategic commercial developments and spaces.</p>
          </div>
          <div className="bg-[var(--color-sand)] p-8 rounded-lg min-h-[250px] flex flex-col justify-end">
            <h3 className="text-2xl font-bold mb-2">Community Partnership</h3>
            <p>Investing in neighborhoods and collaborative growth.</p>
          </div>
          <div className="bg-[var(--color-sand)] p-8 rounded-lg min-h-[250px] flex flex-col justify-end">
            <h3 className="text-2xl font-bold mb-2">Strategic Acquisitions</h3>
            <p>Identifying and unlocking property potential.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
