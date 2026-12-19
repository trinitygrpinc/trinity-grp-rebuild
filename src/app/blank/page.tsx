import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function BlankPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Privacy Policy</h1>
        <p>Our privacy policy terms.</p>
      </main>
      <Footer />
    </div>
  );
}
