import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function Blank2Page() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Terms & Conditions</h1>
        <p>Our terms and conditions.</p>
      </main>
      <Footer />
    </div>
  );
}
