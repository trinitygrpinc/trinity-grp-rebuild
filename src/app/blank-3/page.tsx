import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function Blank3Page() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Refund Policy</h1>
        <p>Our refund policy terms.</p>
      </main>
      <Footer />
    </div>
  );
}
