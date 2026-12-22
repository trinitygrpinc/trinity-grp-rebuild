import type { Metadata } from "next";
import Header from "../../components/layout/Header";
import TransformationReel from "../../components/TransformationReel";
import PastProjectsSection from "../../components/PastProjectsSection";
import AboutCardSection from "../../components/AboutCardSection";

export const metadata: Metadata = {
  title: "About | 3inity Group Inc",
  description:
    "With a decade of market mastery, Trinity Group Inc. transforms distressed residential properties into lasting community assets across West Hartford, CT and Charlotte, NC.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#111916] text-[#F3EFE8]">
      <Header />

      <main className="relative z-20">
        {/* Top Section — About & Mission Statement */}
        <section className="border-b border-[#24322C] bg-[#111916] px-6 pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#D88B63]">
                Our Expertise
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#F3EFE8] md:text-6xl">
                From Vision to Value—We Deliver Excellence
              </h1>

              <div className="my-7 h-px w-20 bg-[#B86B43]" />

              <p className="max-w-2xl font-sans text-base leading-relaxed text-[#A9B2AC] md:text-lg">
                With a decade of market mastery, Trinity Group Inc. brings unparalleled insight to
                every acquisition. We don&apos;t just invest in properties—we invest in futures,
                transforming spaces into catalysts for community growth and lasting returns.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#transformations"
                  className="inline-flex items-center border border-[#B86B43] bg-[#B86B43] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:bg-[#9E5D3A]"
                >
                  Explore Transformations ↓
                </a>
                <a
                  href="#past-projects"
                  className="inline-flex items-center border border-[#24322C] bg-[#0B0E0D] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:border-[#B86B43] hover:text-[#D88B63]"
                >
                  View Past Projects
                </a>
              </div>
            </div>

            {/* Right-side Regional Footprint Card */}
            <aside className="border border-[#24322C] bg-[#0B0E0D] p-8 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#24322C] pb-4">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
                  Regional Footprint
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D88B63]">
                  Since 2015
                </span>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="font-serif text-2xl font-medium text-[#F3EFE8]">
                    West Hartford, CT
                  </p>
                  <a
                    href="tel:8602059484"
                    className="mt-1 inline-block font-sans text-sm tracking-wide text-[#D88B63] transition-colors hover:text-[#F3EFE8]"
                  >
                    (860) 205-9484
                  </a>
                </div>

                <div className="h-px w-full bg-[#24322C]" />

                <div>
                  <p className="font-serif text-2xl font-medium text-[#F3EFE8]">
                    Charlotte, NC
                  </p>
                  <a
                    href="tel:9802422204"
                    className="mt-1 inline-block font-sans text-sm tracking-wide text-[#D88B63] transition-colors hover:text-[#F3EFE8]"
                  >
                    (980) 242-2204
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-[#24322C] pt-5">
                <p className="font-serif text-lg italic text-[#A9B2AC]">
                  P.S. We answer the phone.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Middle Section — Pure Visual 8-Stage 3D Transformation Reel */}
        <TransformationReel />

        {/* Bottom Section — Past Projects */}
        <PastProjectsSection />

        {/* Floating Parchment About/Contact Card */}
        <AboutCardSection />
      </main>
    </div>
  );
}
