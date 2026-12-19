import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function TermsConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-terracotta)] text-white border-4 border-emerald-500">
      <div className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest text-center">Route: /blank-2</div>
      <Header />
      <main className="flex-1 py-16 px-6 max-w-4xl mx-auto w-full">
        <h1 className="text-5xl font-bold mb-4">Terms & Conditions</h1>
        <p className="text-sm text-zinc-300 mb-8">[Pending source text from Wix artifact capture — placeholder view]</p>
        <div className="bg-white/10 p-8 rounded-lg text-zinc-100 leading-relaxed space-y-4">
          <p>
            This route (/blank-2) corresponds to the Terms & Conditions page on the live Wix site. The source text in the captured artifact is sparse/pending official extraction; placeholder framework is active to maintain route integrity.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
