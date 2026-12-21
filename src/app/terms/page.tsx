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

const TERMS_CLAUSES = [
  {
    number: "01",
    title: "Exploratory Use & CT / NC Statute of Frauds",
    body: [
      "This site and its listings are for exploratory use only. Nothing displayed here is an offer to sell, a solicitation of an offer to buy, or a recommendation of any specific property. Property information is deemed reliable but not guaranteed, and all measurements, square footage, and features should be independently verified before reliance.",
      "Under the Connecticut Statute of Frauds and the North Carolina Statute of Frauds, agreements for the sale of real property generally are not enforceable unless they are in writing and signed by the party to be charged. No oral representation made on or through this site creates a binding contract for the sale or lease of real estate.",
      "Use of this site does not create an agency, brokerage, or fiduciary relationship between you and 3inity Group Inc unless and until a written engagement agreement is signed by both parties.",
    ],
  },
  {
    number: "02",
    title: "Principal Developer Role & No Implied Brokerage",
    body: [
      "3inity Group Inc acts primarily as a principal developer and builder, not as a licensed real estate broker or agent. When we sell or lease property that we own, we do so as principal, and no brokerage commission or implied agency arises from your use of this site or from any conversation with our team.",
      "Nothing on this site implies that 3inity Group Inc is acting as your broker, your agent, or your fiduciary. If you desire representation as a buyer or tenant, you should engage a separately licensed real estate professional of your own choosing.",
      "Where a licensed broker or agent is involved in a transaction, their role, compensation, and duties will be disclosed in writing pursuant to applicable Connecticut and North Carolina law before any binding obligation is undertaken.",
    ],
  },
  {
    number: "03",
    title: "Property Submissions, Broker Co-Ops & State Licensing",
    body: [
      "Property submissions received through this site are reviewed at 3inity Group Inc's sole discretion. Submission of a property does not create any obligation to list, market, acquire, or compensate for that property, and submissions may be declined at any time without notice.",
      "Any cooperation with outside brokers or agents (co-op arrangements) is offered solely at 3inity Group Inc's discretion and must be documented in a written co-op agreement specifying commission, duties, and scope before any transaction proceeds.",
      "3inity Group Inc is not licensed as a real estate broker in Connecticut or North Carolina. Development, construction, and principal-sale activities are performed under applicable trade and contractor licenses where required, and real estate brokerage services, when engaged, are performed by properly licensed third-party professionals.",
    ],
  },
  {
    number: "04",
    title: "Construction Standards & Fair Housing (CT & NC)",
    body: [
      "Properties developed, renovated, or sold by 3inity Group Inc are intended to comply with applicable Connecticut State Building Code and North Carolina State Building Code requirements in effect at the time of permitting, as well as applicable local municipal codes in West Hartford CT, Charlotte NC, and surrounding areas.",
      "3inity Group Inc complies with the federal Fair Housing Act, the Connecticut Fair Housing Act, and the North Carolina Fair Housing Act. We do not discriminate on the basis of race, color, religion, sex, familial status, disability, national origin, or any other protected class in the sale, rental, or financing of housing, or in the terms and conditions of any transaction.",
      "All marketing and advertising on this site is intended to be inclusive and non-discriminatory. If you believe you have experienced discrimination in connection with a property or transaction involving 3inity Group Inc, contact us at business@trinitygrpinc.com.",
    ],
  },
  {
    number: "05",
    title: "Intellectual Property, Liability & Dual-State Venue (Hartford County CT / Mecklenburg County NC)",
    body: [
      "All content on this site — including text, graphics, logos, photographs, designs, and software — is the property of 3inity Group Inc or its licensors and is protected by copyright, trademark, and other intellectual property laws. You may view and print materials from this site for your personal, non-commercial use only. No other use, reproduction, or distribution is permitted without our prior written consent.",
      "This site and its content are provided \"as is\" without warranties of any kind, express or implied. 3inity Group Inc disclaims all warranties, including warranties of merchantability, fitness for a particular purpose, title, and non-infringement. To the fullest extent permitted by law, 3inity Group Inc is not liable for any indirect, incidental, consequential, special, or punitive damages arising out of or relating to your use of this site or any property transaction.",
      "Any dispute arising out of or relating to these terms or your use of this site shall be governed by the laws of the State of Connecticut or the State of North Carolina, as applicable to the property or transaction in question. Exclusive venue for any legal proceeding shall be the state or federal courts located in Hartford County, Connecticut or Mecklenburg County, North Carolina, as applicable, and you consent to the jurisdiction of those courts.",
    ],
  },
];

export default function TermsConditionsPage() {
  const [expanded, setExpanded] = useState<boolean[]>(() =>
    TERMS_CLAUSES.map((_, i) => i === 0)
  );

  const allOpen = expanded.every(Boolean);

  const toggleClause = (index: number) => {
    setExpanded((prev) => prev.map((open, i) => (i === index ? !open : open)));
  };

  const toggleAll = () => {
    setExpanded((prev) => {
      const opening = !prev.every(Boolean);
      return TERMS_CLAUSES.map(() => opening);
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
            <Link
              href="/privacy-policy"
              className="text-[#A6AEA9] transition-colors hover:text-[#F4EFE6]"
            >
              Privacy Policy
            </Link>
            <span
              aria-current="page"
              className="border-b border-[#C89B6E] pb-0.5 font-medium text-[#F4EFE6]"
            >
              Terms & Conditions
            </span>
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
          Terms & Conditions
        </h1>
        <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#A6AEA9]">
          The terms governing your use of this site and your interactions with
          3inity Group Inc. Plainly stated, in full.
        </p>

        {/* Trust dock */}
        <div className="mt-10 rounded-sm border border-white/10 bg-[#121816]">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              "No implied brokerage",
              "CT & NC fair housing",
              "Dual-state venue",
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
          {TERMS_CLAUSES.map((clause, index) => {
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
      <div className="border-t border-white/10 bg-[#121816]">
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
