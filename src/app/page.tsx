import ShowingScrollStory from "../components/home/ShowingScrollStory";
import Header from "../components/layout/Header";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />

      <main>
        {/* Scroll Story */}
        <ShowingScrollStory />

        {/* About anchor slot (About section to be added here) */}
        <div id="about" className="relative z-20" aria-hidden="true" />
      </main>
    </div>
  );
}