import Link from "next/link";
import Image from "next/image";
import { siteMedia } from "../../data/site-media";
import { NAVIGATION } from "../../data/navigation";

export default function Header() {
  return (
    <header className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Image
            src={siteMedia.logo}
            alt="3inity Logo"
            width={32}
            height={32}
            className="object-contain"
          />
          Trinity Group Inc
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-6">
        {NAVIGATION.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="hover:text-[var(--color-primary)] transition-colors duration-base"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button className="md:hidden p-2">
        <span className="block w-6 h-0.5 bg-black mb-1"></span>
        <span className="block w-6 h-0.5 bg-black"></span>
      </button>
    </header>
  );
}
