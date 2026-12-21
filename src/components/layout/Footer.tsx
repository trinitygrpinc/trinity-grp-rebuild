"use client";

import { useState } from "react";
import Link from "next/link";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.42.4.6.24 1.04.52 1.5.98.46.46.74.9.98 1.5.16.46.35 1.25.4 2.42.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.4 2.42-.24.6-.52 1.04-.98 1.5-.46.46-.9.74-1.5.98-.46.16-1.25.35-2.42.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.42-.4-.6-.24-1.04-.52-1.5-.98-.46-.46-.74-.9-.98-1.5-.16-.46-.35-1.25-.4-2.42C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.96.4-2.42.24-.6.52-1.04.98-1.5.46-.46.9-.74 1.5-.98.46-.16 1.25-.35 2.42-.4C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.5.01-4.73.07-1.04.05-1.6.22-1.98.36-.5.2-.85.43-1.23.8-.37.38-.6.73-.8 1.23-.14.38-.31.94-.36 1.98-.06 1.23-.07 1.58-.07 4.73s.01 3.5.07 4.73c.05 1.04.22 1.6.36 1.98.2.5.43.85.8 1.23.38.37.73.6 1.23.8.38.14.94.31 1.98.36 1.23.06 1.58.07 4.73.07s3.5-.01 4.73-.07c1.04-.05 1.6-.22 1.98-.36.5-.2.85-.43 1.23-.8.37-.38.6-.73.8-1.23.14-.38.31-.94.36-1.98.06-1.23.07-1.58.07-4.73s-.01-3.5-.07-4.73c-.05-1.04-.22-1.6-.36-1.98-.2-.5-.43-.85-.8-1.23a3.3 3.3 0 0 0-1.23-.8c-.38-.14-.94-.31-1.98-.36-1.23-.06-1.58-.07-4.73-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm6.34-3.2a1.16 1.16 0 1 1 0 2.33 1.16 1.16 0 0 1 0-2.33Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M17.53 3h3.02l-6.6 7.55L21.8 21h-6.08l-4.77-6.24L5.4 21H2.38l7.06-8.07L2.2 3h6.23l4.31 5.7L17.53 3Zm-1.06 16.2h1.67L7.63 4.7H5.84l10.63 14.5Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M16.6 2h-2.85v13.14a2.43 2.43 0 1 1-1.95-2.38V9.86a5.33 5.33 0 1 0 4.8 5.29V8.62a6.28 6.28 0 0 0 3.68 1.18V6.93a3.44 3.44 0 0 1-2.46-1.02A3.44 3.44 0 0 1 16.6 2Z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;

    if (!EMAIL_REGEX.test(email)) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        body: JSON.stringify({ email, agreed }),
        headers: { "Content-Type": "application/json" },
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="relative z-20 overflow-hidden border-t border-[#24322C] bg-[#111916] font-sans text-[#F3EFE8] antialiased selection:bg-[#B86B43]/30">
      {/* Background image + directional scrims */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/footer-estate.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[left_70%] opacity-95"
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to right, rgba(17,25,22,0.34) 0%, rgba(17,25,22,0.58) 38%, rgba(17,25,22,0.92) 58%, #111916 76%), linear-gradient(to top, rgba(17,25,22,0.60) 0%, rgba(17,25,22,0.12) 55%, rgba(17,25,22,0.32) 100%)",
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to top, rgba(17,25,22,0.88) 0%, rgba(17,25,22,0.22) 55%, rgba(17,25,22,0.42) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/images/3inity-logo-vertical.png"
              alt="3inity Group Inc"
              style={{ height: "48px", width: "auto", objectFit: "contain" }}
              className="shrink-0"
            />
            <div className="border-l border-white/15 pl-4">
              <p className="font-serif text-[26px] font-medium leading-none tracking-[0.03em] text-[#F3EFE8] sm:text-[30px]">
                3inity Group Inc
              </p>
              <p className="mt-2 text-[9.5px] font-medium uppercase tracking-[0.34em] text-[#A9B2AC]">
                DEVELOPMENT • CONSTRUCTION
              </p>
            </div>
          </div>

          <div className="h-px w-12 bg-[#B86B43]" />
          <h2 className="font-serif text-4xl font-normal leading-[1.08] text-[#F3EFE8] sm:text-5xl">
            Committed to Excellence
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#F3EFE8]/80">
            &ldquo;Transforming spaces, elevating communities, and building legacies across the East Coast since 2015&rdquo;
          </p>
        </div>

        {/* Right columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-7 gap-12 lg:border-l lg:border-white/10 lg:pl-10">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
                Direct Contact
              </h4>
              <div className="flex flex-col gap-2 text-sm text-[#F3EFE8]/85">
                <p>860-205-9484 CT</p>
                <p>980-242-2204 NC</p>
                <a
                  href="mailto:business@trinitygrpinc.com"
                  className="w-fit transition-colors hover:text-[#B86B43]"
                >
                  business@trinitygrpinc.com
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
                Service Footprint
              </h4>
              <p className="text-sm leading-relaxed text-[#F3EFE8]/85">
                W. Hartford CT & all surrounding areas, plus Charlotte NC & all surrounding areas.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
                Policies
              </h4>
              <div className="flex flex-col gap-2 text-sm text-[#F3EFE8]/85">
                <Link href="/privacy-policy" className="w-fit transition-colors hover:text-[#B86B43]">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="w-fit transition-colors hover:text-[#B86B43]">
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
              Newsletter
            </h4>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label htmlFor="footer-newsletter-email" className="text-sm text-[#F3EFE8]/85">
                Email *
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="your@email.com"
                className="border-b border-[#F3EFE8]/30 bg-transparent py-2 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
                required
              />
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[#F3EFE8]/70">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="h-4 w-4 shrink-0 accent-[#B86B43]"
                  required
                />
                I agree to receive email updates.
              </label>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-fit rounded-sm bg-[#B86B43] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B86B43]/85 disabled:opacity-60"
              >
                {status === "submitting" ? "Subscribing…" : "Subscribe"}
              </button>
              {status === "success" && (
                <p className="text-xs text-[#A9B2AC]">Thank you — you&rsquo;re on the list.</p>
              )}
              {status === "error" && (
                <p className="text-xs text-[#B86B43]">Please enter a valid email and agree to continue.</p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-[#F3EFE8]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#F3EFE8]/60 sm:flex-row">
          <p>&copy; 2027 by Trinity group inc.</p>
          <div className="flex items-center gap-5 text-[#F3EFE8]/70">
            <a href="#" aria-label="Facebook" className="transition-colors hover:text-[#B86B43]">
              <FacebookIcon />
            </a>
            <a href="#" aria-label="Instagram" className="transition-colors hover:text-[#B86B43]">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="X" className="transition-colors hover:text-[#B86B43]">
              <XIcon />
            </a>
            <a href="#" aria-label="TikTok" className="transition-colors hover:text-[#B86B43]">
              <TikTokIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
