import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

export default function BookOnlinePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Book Online / Contact</h1>
        <p>Get in touch with us.</p>
      </main>
      <Footer />
    </div>
  );
}
