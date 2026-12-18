import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap row">
        <span>
          <b style={{ color: "var(--ink)" }}>The Budget Wedding</b> — beautiful weddings at $10k,
          $15k and $25k.
        </span>
        <span>
          Trend data: Pinterest Wedding Trends Report 2026 · Costs: The Knot 2026 Real Weddings
          Study
        </span>
      </div>
      <div className="wrap">
        <nav className="foot-links" aria-label="About and help">
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
