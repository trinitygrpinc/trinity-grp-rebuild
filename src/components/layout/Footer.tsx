export default function Footer() {
  return (
    <footer style={{ padding: "2rem", textAlign: "center", borderTop: "1px solid #eaeaea", marginTop: "auto" }}>
      <p>&copy; {new Date().getFullYear()} Trinity Group Inc. All rights reserved.</p>
    </footer>
  );
}
