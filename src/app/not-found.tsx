import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="page" style={{ textAlign: "center", paddingTop: "56px" }}>
        <span className="script" style={{ fontSize: "2rem", color: "var(--plum)" }}>
          oops…
        </span>
        <h1>Page not found</h1>
        <p style={{ color: "var(--ink-soft)" }}>
          We could not find that wedding guide or page. Browse all our budget breakdowns and
          checklists below.
        </p>
        <div className="hero-cta" style={{ justifyContent: "center" }}>
          <Link className="btn" href="/">
            Back to all wedding ideas
          </Link>
          <Link className="btn ghost" href="/budget">
            Open Budget Tool
          </Link>
        </div>
      </div>
    </section>
  );
}
