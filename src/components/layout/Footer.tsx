import Link from "next/link";
import Image from "next/image";
import { siteMedia } from "../../data/site-media";

export default function Footer() {
  return (
    <footer className="mt-auto bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <Image
            src={siteMedia.logo}
            alt="Trinity Group Inc Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          <span className="font-bold text-lg text-[#2d2522]">Trinity Group Inc</span>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-[var(--color-muted)]">
          <Link href="/" className="hover:text-[#b86346] transition-colors">Home</Link>
          <Link href="/blank" className="hover:text-[#b86346] transition-colors">About</Link>
          <Link href="/portfolio" className="hover:text-[#b86346] transition-colors">Portfolio</Link>
          <Link href="/book-online" className="hover:text-[#b86346] transition-colors">Contact</Link>
        </div>

        <div className="text-xs text-[var(--color-muted)] text-center md:text-right">
          &copy; {new Date().getFullYear()} Trinity Group Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
