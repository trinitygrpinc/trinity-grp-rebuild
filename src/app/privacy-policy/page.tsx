"use client";

import { useState } from "react";
import Link from "next/link";
import { Bodoni_Moda, Outfit } from "next/font/google";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const PRIVACY_CLAUSES = [
  {
    number: "01",
    title: "Information Collected & Off-Market Discretion",
    body: [
      "We collect the minimum information necessary to respond to your inquiry, represent your interests in a transaction, and communicate about properties. This typically includes your name, email address, phone number, and any property preferences or details you choose to share with us.",
      "When you inquire about an off-market or discreet listing, we treat the existence and details of that property as confidential. Off-market information is shared only with you and only for the purpose of your evaluation — it is never broadcast, advertised, or used as marketing material without the owner's explicit direction.",
      "We do not collect sensitive personal information beyond what is needed for these purposes, and we do not build behavioral profiles on our clients.",
    ],
  },
  {
    number: "02",
    title: "Zero Lead Brokerage & Limited Transaction Sharing",
    body: [
      "3inity Group Inc does not sell your information to lead brokers, lead aggregators, or data brokers. Ever. Your contact details are not passed to third parties for their own marketing, solicitation, or resale.",
      "During an active transaction, we share information only with the parties strictly necessary to close that transaction — such as title companies, attorneys, lenders, or the counterparty — and only the details required for their role. Once a transaction concludes, sharing stops.",
      "If a situation ever arises where broader disclosure would be genuinely necessary, we will seek your explicit consent first, or notify you as required by law.",
    ],
  },
  {
    number: "03",
    title: "Newsletter Consent & Direct Outreach",
    body: [
      "Our newsletter is strictly opt-in. If you subscribe through our site, you are agreeing to receive occasional emails about off-market opportunities, project updates, and company news. Every message we send includes a way to unsubscribe, and honoring an unsubscribe request is immediate.",
      "Outside the newsletter, we may reach out directly — by email or phone — only in response to an inquiry you initiated, an active transaction you are part of, or an off-market opportunity we have reason to believe matches your stated interests. You can ask us to stop direct outreach at any time by emailing business@trinitygrpinc.com.",
      "We will never add you to a contact list without a clear action on your part, and we do not purchase contact lists from others.",
    ],
  },
  {
    number: "04",
    title: "Connecticut (CTDPA) & North Carolina Privacy Rights",
    body: [
      "If you are a Connecticut resident, the Connecticut Data Privacy Act (CTDPA) gives you rights over your personal data, including the right to know what we hold, the right to correct it, the right to delete it, the right to obtain a portable copy, and the right to opt out of targeted advertising or profiling.",
      "If you are a North Carolina resident, you have parallel rights under the North Carolina Consumer Privacy Act, including access, correction, deletion, and the ability to appeal a denial of a request.",
      "Because we keep a deliberately small footprint of personal data, most requests are simple for us to fulfill. To exercise any of these rights, contact us at business@trinitygrpinc.com. We will verify your request, act within the timeframes each law requires, and never penalize you for asserting your rights.",
    ],
  },
  {
    number: "05",
    title: "Security Safeguards, Retention & Policy Updates",
    body: [
      "We maintain reasonable administrative, technical, and physical safeguards appropriate to the sensitivity of the information we hold — including access controls that limit who at 3inity Group Inc can view client data, and secure channels for transaction communications.",
      "We retain personal information only as long as it serves the purpose for which it was collected: active correspondence, an open transaction, or your newsletter subscription. When a purpose ends, the associated data is deleted or de-identified.",
      "As our practices or the law evolve, this policy may be updated. The current version will always live at this page, and material changes will be noted to newsletter subscribers. Continued use of our services after an update constitutes acceptance of the revised policy.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const [expanded, setExpanded] = useState<boolean[]>(() =>
    PRIVACY_CLAUSES.map((_, i) => i === 0)
  );

  const allOpen = expanded.every(Boolean);

  const toggleClause = (index: number) => {
    setExpanded((prev) => prev.map((open, i) => (i === index ? !open : open)));
  };

  const toggleAll = () => {
    setExpanded((prev) => {
      const opening = !prev.every(Boolean);
      return PRIVACY_CLAUSES.map(() => opening);
    });
  };

  return (
    <main
      className={`${outfit.className} relative z-20 min-h-screen bg-[#0B0E0D] text-[#F4EFE6] antialiased selection:bg-[#C89B6E]/30`}
    >
      {/* Legal sub-nav */}
      <div role="navigation" className="border-b border-white/10 bg-[#0B0E0D]">
        <nav
          aria-label="Legal navigation"
          className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4 text-sm"
        >
          <Link
            href="/"
            className="font-serif text-base italic text-[#F4EFE6] transition-colors hover:text-[#C89B6E]"
          >
            3inity Group Inc
          </Link>
          <div className="flex items-center gap-6">
            <span
              aria-current="page"
              className="border-b border-[#C89B6E] pb-0.5 font-medium text-[#F4EFE6]"
            >
              Privacy Policy
            </span>
            <Link
              href="/terms"
              className="text-[#A6AEA9] transition-colors hover:text-[#F4EFE6]"
            >
              Terms & Conditions
            </Link>
          </div>
        </nav>
      </div>

      {/* Page intro */}
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-10">
        <p className="text-xs font-medium uppercase tracking-[0.34em] text-[#A6AEA9]">
          3inity Group Inc
        </p>
        <h1
          className={`${bodoni.className} mt-4 text-4xl font-normal leading-tight text-[#F4EFE6] sm:text-5xl`}
        >
          Privacy Policy
        </h1>
        <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#A6AEA9]">
          How we collect, use, protect, and — where you ask us to — delete your
          information. Plainly stated, in full.
        </p>

        {/* Trust dock */}
        <div className="mt-10 rounded-sm border border-white/10 bg-[#121816]">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              "No sale of your data",
              "No lead brokers",
              "CT & NC rights honored",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-5 py-4 text-xs font-medium tracking-wide text-[#A6AEA9]"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0 rounded-full bg-[#C89B6E]"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clauses */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <p className="text-xs font-medium uppercase tracking-[0.34em] text-[#A6AEA9]">
            The Five Clauses
          </p>
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-sm border border-white/10 bg-[#121816] px-4 py-2 text-xs font-medium tracking-wide text-[#F4EFE6] transition-colors hover:border-[#C89B6E]/40 hover:text-[#C89B6E]"
          >
            {allOpen ? "Collapse All" : "Expand All"}
          </button>
        </div>

        <div className="divide-y divide-white/10">
          {PRIVACY_CLAUSES.map((clause, index) => {
            const isOpen = expanded[index];
            return (
              <div key={clause.number} className="py-2">
                <button
                  type="button"
                  onClick={() => toggleClause(index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-baseline gap-5 py-4 text-left"
                >
                  <span
                    className={`${bodoni.className} shrink-0 text-sm italic text-[#C89B6E]`}
                  >
                    {clause.number}
                  </span>
                  <span className="flex-1 text-base font-medium leading-snug text-[#F4EFE6] transition-colors group-hover:text-[#C89B6E] sm:text-lg">
                    {clause.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative ml-2 inline-block h-3 w-3 shrink-0 self-center"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#C89B6E]" />
                    <span
                      className={`absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-[#C89B6E] transition-transform duration-300 ${
                        isOpen ? "scale-y-0" : "scale-y-100"
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pl-10 pr-2">
                    {clause.body.map((paragraph, i) => (
                      <p
                        key={i}
                        className="mb-4 text-sm font-light leading-relaxed text-[#A6AEA9] last:mb-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom contact bar */}
      <div className="border-t border-white/10 bg-[#0B0E0D]">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm sm:flex-row">
          <a
            href="mailto:business@trinitygrpinc.com"
            className="text-[#F4EFE6] transition-colors hover:text-[#C89B6E]"
          >
            business@trinitygrpinc.com
          </a>
          <p className="tracking-wide text-[#A6AEA9]">
            CT: 860-205-9484 · NC: 980-242-2204
          </p>
        </div>
      </div>
    </main>
  );
}
