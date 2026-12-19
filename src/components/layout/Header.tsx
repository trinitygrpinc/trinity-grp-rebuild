import Link from "next/link";
import { NAVIGATION } from "../../data/navigation";

export default function Header() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem 2rem", borderBottom: "1px solid #eaeaea" }}>
      <div>
        <Link href="/" style={{ fontWeight: "bold", textDecoration: "none", color: "inherit" }}>
          Trinity Group Inc
        </Link>
      </div>
      <nav style={{ display: "flex", gap: "1.5rem" }}>
        {NAVIGATION.map((item) => (
          <Link key={item.href} href={item.href} style={{ textDecoration: "none", color: "inherit" }}>
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
