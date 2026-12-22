"use client";

import { Italianno } from "next/font/google";
import { Inter } from "next/font/google";

// Image configuration — easy to swap
const BACKDROP_IMAGE_SRC = "/images/contact-backdrop.jpg";
const INSET_IMAGE_SRC = "/images/contact-insert.jpg";

const italianno = Italianno({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-italianno",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function ContactCardSection() {
  return (
    <section
      className={`${inter.className} relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#181A19] px-6 py-28 sm:px-14 sm:py-36 lg:py-44`}
      aria-labelledby="contact-card-heading"
    >
      {/* Backdrop image layer */}
      <img
        src={BACKDROP_IMAGE_SRC}
        alt=""
        aria-hidden="true"
        className="pointer-events-none z-10 absolute inset-0 h-full w-full object-cover object-center grayscale-[75%] brightness-[0.82] contrast-115"
      />

      {/* Radial vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none z-10 absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(20,22,21,0.06) 0%, rgba(12,14,13,0.58) 100%)",
        }}
      />

      {/* Parchment card */}
      <article
        className="relative z-10 w-full max-w-[760px] bg-[#F3EFE8] p-6 text-[#111916] sm:p-9 lg:p-10"
      >
        {/* Top row */}
        <div className="flex items-start justify-between gap-4">
          {/* Left: Italianno heading */}
          <h1
            id="contact-card-heading"
            className={`${italianno.className} text-5xl font-normal leading-[0.88] text-[#111916] sm:text-6xl lg:text-[68px]`}
            style={{
              WebkitTextStroke: "0.7px #111916",
              paintOrder: "stroke fill",
            }}
          >
            3inity Group Inc.
          </h1>

          {/* Right: Stacked "Let's Get To Work" */}
          <div
            className="pointer-events-none shrink-0 select-none pt-1 text-right text-[8.5px] font-medium uppercase leading-[1.45] tracking-[0.22em] text-[#111916]/85"
            aria-hidden="true"
          >
            <div>Let's</div>
            <div>Get</div>
            <div>To</div>
            <div>Work</div>
          </div>
        </div>

        {/* Lower body */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-7 sm:mt-10 sm:grid-cols-12 sm:gap-8">
          {/* Left column */}
          <div className="sm:col-span-7 flex flex-col justify-between space-y-6">
            {/* Eyebrow */}
            <p className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#535D58]">
              / CT & NC • Est. 2015
            </p>

            {/* Body copy */}
            <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#111916]">
              We would be delighted to cultivate a rapport with your team. Whether you are selling
              a property, exploring an acquisition, planning a bespoke renovation, or seeking a
              strategic partnership, we welcome both residential and commercial opportunities
              across Connecticut and North Carolina. We welcome your email or reach us directly
              by phone.
            </p>

            {/* Highlight strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#111916]/15 pt-4">
              <div>
                <p className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#535D58]">
                  Regions
                </p>
                <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#111916]">
                  Connecticut & North Carolina
                </p>
              </div>
              <div>
                <p className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#535D58]">
                  Focus
                </p>
                <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#111916]">
                  On & Off-Market Acquisitions
                </p>
              </div>
            </div>

            {/* CTA link */}
            <a
              href="/#intake-form"
              className="border-b border-[#111916] pb-0.5 text-[10.5px] font-medium tracking-[0.06em] text-[#111916] transition-colors hover:border-[#B86B43] hover:text-[#8F4A27]"
            >
              Share Your Insights →
            </a>

            {/* Quote */}
            <blockquote className="text-[9.5px] font-medium tracking-[0.06em] text-[#535D58]">
              "Keep going. No matter what." — Reginald F. Lewis
            </blockquote>
          </div>

          {/* Right column */}
          <div className="sm:col-span-5 flex flex-col justify-between">
            {/* Label */}
            <p className="mb-2 text-right text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#535D58]">
              CT / NC / Direct
            </p>

            {/* Photo frame */}
            <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#E6E0D6] sm:min-h-[210px]">
              <img
                src={INSET_IMAGE_SRC}
                alt="3inity Group Inc. representative"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}