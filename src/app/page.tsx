import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1>Welcome to Trinity Group Inc</h1>
        <p>Rebuilding the Wix experience.</p>
      </main>
      <Footer />
    </div>
  );
}
