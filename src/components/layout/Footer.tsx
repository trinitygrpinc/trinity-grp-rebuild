import Link from "next/link";
import Image from "next/image";
import { siteMedia } from "../../data/site-media";

export default function Footer() {
  return (
    <footer className="mt-auto">
      {/* Cobalt blue footer divider */}
      <div className="h-3 w-full bg-[var(--color-cobalt)]" />

      {/* Split footer layout matching Wix capture */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left half: newsletter section with background image */}
        <div className="relative bg-zinc-900 text-white p-12 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src={siteMedia.bannerBg}
              alt="Background"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 mb-8">
            <span className="text-xs uppercase tracking-widest text-zinc-400 block mb-2">Trinity Group Inc</span>
            <h2 className="text-3xl font-bold">Committed to Excellence</h2>
          </div>
          <div className="relative z-10 space-y-4">
            <p className="text-sm text-zinc-300">Know of a property, on or off the market, with potential? We want to hear from you!</p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Email *"
                className="w-full bg-white/10 border border-white/20 rounded p-3 text-white placeholder-zinc-400"
              />
              <label className="flex items-center gap-2 text-sm text-zinc-300">
                <input type="checkbox" className="rounded" />
                <span>Yes, subscribe me to your newsletter. *</span>
              </label>
              <button className="bg-white text-black px-6 py-2.5 rounded font-medium hover:bg-zinc-200 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Right half: brand info, locations, phones, and legal links */}
        <div className="bg-[var(--color-terracotta)] text-white p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded">
                <Image
                  src={siteMedia.logo}
                  alt="3inity Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg tracking-wider">3inity</h3>
                <p className="text-xs tracking-widest uppercase">Development & Construction</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed max-w-md">
              Transforming spaces, elevating communities, and building legacies across the Northeast since 2015.
            </p>

            <div className="space-y-2 text-sm">
              <p>860-205-9484 CT</p>
              <p>980-242-2204 NC</p>
              <p>business@trinitygrpinc.com</p>
            </div>

            <p className="text-xs text-zinc-200">
              Located in W. Hartford CT & All surrounding areas + Charlotte NC & All surrounding areas
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20 flex flex-wrap justify-between items-center gap-4 text-xs">
            <div className="flex gap-4">
              <Link href="/blank" className="hover:underline">Privacy Policy</Link>
              <Link href="/blank-2" className="hover:underline">Terms & Conditions</Link>
              <Link href="/blank-3" className="hover:underline">Refund Policy</Link>
            </div>
            <p>&copy; 2026 by Trinity Group Inc. Powered and secured by Wix</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
