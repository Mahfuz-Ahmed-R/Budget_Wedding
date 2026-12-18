import Link from "next/link";
import IdeasExplorer from "@/components/IdeasExplorer";
import { buildWebsiteJsonLd } from "@/lib/ld";
import { fetchAllArticles, TRENDS } from "@/lib/supabase";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await fetchAllArticles();
  const ld = buildWebsiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <section>
        <div className="hero">
          <div>
            <span className="script">plan it beautifully…</span>
            <h1>
              A beautiful wedding, without the <span className="hl">$34,200</span> price tag.
            </h1>
            <p className="lede">
              Real budget breakdowns, free printable checklists and the exact 2026 styles couples
              are saving on Pinterest — planned step by step, at $10k, $15k and $25k.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#ideas">
                Browse the ideas
              </a>
              <Link className="btn ghost" href="/budget">
                Open Budget Tool
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="n">7bn+</div>
                <div className="l">wedding searches on Pinterest last year</div>
              </div>
              <div>
                <div className="n">16.7bn</div>
                <div className="l">wedding ideas saved on Pinterest</div>
              </div>
              <div>
                <div className="n">77%</div>
                <div className="l">of couples plan their wedding on Pinterest</div>
              </div>
            </div>
          </div>
          <div className="hero-img">
            <img
              src="/hero.jpg"
              alt="Romantic budget wedding table setting with candles and florals"
            />
          </div>
        </div>

        <div className="trends">
          <span className="script">what couples are searching now</span>
          <h2>2026 Wedding Trends, by the Numbers</h2>
          <div className="trend-grid" id="trendGrid">
            {TRENDS.map((t) => (
              <div key={t.t} className="trend fade">
                <div className="g">{t.g}</div>
                <div className="t">{t.t}</div>
              </div>
            ))}
          </div>
          <p className="src-note">
            Search growth: Pinterest Wedding Trends Report 2026. Average wedding cost $34,200 and
            median $18,231: The Knot 2026 Real Weddings Study and The Wedding Report, via industry
            research.
          </p>
        </div>

        <div className="adslot" aria-hidden="true">
          <span>Advertisement</span>
        </div>

        <IdeasExplorer articles={articles} />

        <div className="adslot" aria-hidden="true">
          <span>Advertisement</span>
        </div>

        <div className="info-grid">
          <div className="info-card fade">
            <h2>About The Budget Wedding</h2>
            <p>
              The average US wedding now costs $34,200 — but the median couple spends $18,231, and
              plenty spend far less. The gap between those numbers is where this site lives.
            </p>
            <p>
              Every guide here starts from a real budget — $10k, $15k or $25k — with real cost
              tables, DIY-versus-hire comparisons and free printables, built around the styles
              couples are loving for 2026.
            </p>
            <p>
              Read more on our <Link href="/about">About page</Link> — or{" "}
              <Link href="/contact">contact us</Link> with a question about a guide or a budget.
            </p>
          </div>
          <div className="info-card fade">
            <h2>$15,000 Budget Planner</h2>
            <p>
              Want to see where every dollar goes before you book a venue? Use our interactive
              budget calculator to split your total across venue, catering, photography, attire and
              flowers.
            </p>
            <p>
              <Link href="/budget">Open the Budget Tool</Link> — or read our{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
