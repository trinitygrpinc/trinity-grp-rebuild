import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function TermsConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1 py-16 px-6 max-w-4xl mx-auto w-full">
        <h1 className="text-5xl font-bold mb-4 text-[var(--color-text)]">Terms & Conditions</h1>
        <p className="text-sm text-[var(--color-muted)] mb-8">[Pending source text from Wix artifact capture — placeholder view]</p>
        <div className="bg-[var(--color-sand-light)] p-8 rounded-lg text-[var(--color-text)] leading-relaxed space-y-4">
          <p>
            This route (/blank-2) corresponds to the Terms & Conditions page on the live Wix site. The source text in the captured artifact is sparse/pending official extraction; placeholder framework is active to maintain route integrity.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
