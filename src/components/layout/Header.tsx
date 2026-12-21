"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = (href: string) => {
    const isActive = pathname === href;
    return `text-sm font-semibold tracking-wide transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] ${
      isActive
        ? "text-[#D88B63] underline underline-offset-8 decoration-[#B86B43]"
        : "text-white/90 hover:text-white"
    }`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent text-white transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link href="/" className="flex flex-col group">
          <div className="flex items-center gap-3">
            <Image
              src="/images/3inity-logo-vertical.png"
              alt="Trinity Group Inc Logo"
              width={36}
              height={45}
              style={{ height: "36px", width: "auto", objectFit: "contain" }}
              priority
            />
            <span className="font-bold text-lg tracking-wide text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Trinity Group Inc
            </span>
          </div>
          <span className="text-[9px] tracking-[0.26em] text-white/90 uppercase mt-0.5 ml-[50px]">CONSTRUCTION & DEVELOPMENT</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={navLinkClass("/")}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Welcome
          </Link>
          <Link
            href="/portfolio"
            className={navLinkClass("/portfolio")}
            aria-current={pathname === "/portfolio" ? "page" : undefined}
          >
            Portfolio
          </Link>
          <Link
            href="/about"
            className={navLinkClass("/about")}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
          <Link
            href="/book-online"
            className="text-sm font-semibold tracking-wide bg-[#b86346] text-white px-5 py-2.5 rounded-full hover:bg-[#a05235] transition-colors shadow-md"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-white"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span className="block w-6 h-0.5 bg-white mb-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.8)]"></span>
          <span className="block w-6 h-0.5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.8)]"></span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#111916] border-y border-[#24322C] px-6 py-5 flex flex-col gap-4"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`text-sm font-semibold tracking-wide ${
              pathname === "/" ? "text-[#D88B63]" : "text-[#F3EFE8] hover:text-[#D88B63]"
            }`}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Welcome
          </Link>
          <Link
            href="/portfolio"
            onClick={() => setMobileOpen(false)}
            className={`text-sm font-semibold tracking-wide ${
              pathname === "/portfolio" ? "text-[#D88B63]" : "text-[#F3EFE8] hover:text-[#D88B63]"
            }`}
            aria-current={pathname === "/portfolio" ? "page" : undefined}
          >
            Portfolio
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className={`text-sm font-semibold tracking-wide ${
              pathname === "/about" ? "text-[#D88B63]" : "text-[#F3EFE8] hover:text-[#D88B63]"
            }`}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
          <Link
            href="/book-online"
            onClick={() => setMobileOpen(false)}
            className="text-sm font-semibold tracking-wide bg-[#B86B43] text-[#F3EFE8] px-5 py-2.5 rounded-full text-center hover:bg-[#9E5D3A] transition-colors"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
