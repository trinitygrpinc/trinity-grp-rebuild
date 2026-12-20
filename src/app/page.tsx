import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Clean Header */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#e8e3de] flex items-center justify-center border border-[#b86346] text-[#2d2522] font-bold text-xs">[T]</div>
          <span className="font-bold text-lg text-[#2d2522]">Trinity Group Inc</span>
        </Link>
        <nav className="flex gap-6 text-[#2d2522] font-medium">
          <Link href="/" className="hover:text-[#b86346]">Welcome</Link>
          <Link href="/blank" className="hover:text-[#b86346]">About</Link>
          <Link href="/portfolio" className="hover:text-[#b86346]">Portfolio</Link>
          <Link href="/book-online" className="hover:text-[#b86346]">Contact</Link>
        </nav>
      </header>

      {/* Banner */}
      <section className="w-full py-8 text-center text-white font-bold text-2xl tracking-wide" style={{ backgroundImage: "linear-gradient(to right, #b86346, #e7b29c)" }}>
        Investing in Tomorrow
      </section>

      {/* Split Hero with Overlapping Card */}
      <main className="relative flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
          <div className="relative w-full h-[300px] md:h-full bg-[#e8e3de] flex items-center justify-center border border-[#b86346] text-[#2d2522] font-mono">
            [IMAGE: executives.jpg]
          </div>
          <div className="relative w-full h-[300px] md:h-full bg-[#2d2522] flex items-center justify-center border border-[#b86346] text-[#e8e3de] font-mono">
            [IMAGE: hero-construction.jpg]
          </div>
        </div>

        {/* Overlapping Card */}
        <div className="relative md:absolute inset-0 flex items-center justify-center p-4 my-8 md:my-0 pointer-events-none">
          <div className="bg-[#e8e3de] p-8 md:p-12 rounded-lg shadow-xl max-w-lg w-full text-center z-10 border border-gray-200 pointer-events-auto">
            <h1 className="text-2xl md:text-3xl font-serif text-[#2d2522] mb-4">
              Revive, Restore, Renew: Transforming Homes, Transforming Lives
            </h1>
            <p className="text-[#2d2522] mb-8 leading-relaxed">
              Trinity Group Inc is dedicated to revitalizing spaces and empowering communities through strategic investment, thoughtful restoration, and professional development.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/portfolio"
                className="bg-[#b86346] text-white px-8 py-3 rounded-full font-medium hover:bg-[#9e5137] transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="/book-online"
                className="bg-[#b86346] text-white px-8 py-3 rounded-full font-medium hover:bg-[#9e5137] transition-colors"
              >
                Book Online
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-gray-200 text-center text-sm text-[var(--color-muted)]">
         &copy; {new Date().getFullYear()} Trinity Group Inc. All rights reserved.
      </footer>
    </div>
  );
}
