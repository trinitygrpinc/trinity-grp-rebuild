import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function PortfolioPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Portfolio</h1>
        <p>Our recent projects and work.</p>
      </main>
      <Footer />
    </div>
  );
}
