import Link from "next/link";
import IdeasExplorer from "@/components/IdeasExplorer";
import { CountUp, HeroSlideshow, type SlideItem } from "@/components/MotionPrimitives";
import { buildWebsiteJsonLd } from "@/lib/ld";
import { fetchAllArticles, TRENDS } from "@/lib/supabase";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await fetchAllArticles();
  const ld = buildWebsiteJsonLd();

  const slides: SlideItem[] = [
    {
      src: "/hero.jpg",
      alt: "Romantic budget wedding table setting with candles and florals",
      caption: "Candlelit Tablescape — $15k Budget Example",
    },
    ...articles
      .filter((a) => Boolean(a.img))
      .slice(0, 3)
      .map((a) => ({
        src: a.img,
        alt: a.alt || a.title,
        caption: a.title,
        href: `/idea/${a.slug}`,
      })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <section>
        <div className="hero">
          <div className="hero-copy">
            <span className="script fade-up" style={{ animationDelay: "0.05s" }}>
              editorial bridal planning · 2026 edition
            </span>
            <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
              A timeless wedding, without the{" "}
              <span className="hl">
                <CountUp target={34200} prefix="$" />
              </span>{" "}
              price tag.
            </h1>
            <p className="lede fade-up" style={{ animationDelay: "0.2s" }}>
              Modelled budget breakdowns, printable timelines, and the 2026
              aesthetics couples are saving — planned with intention at $10k,
              $15k, and $25k.
            </p>
            <div className="hero-cta fade-up" style={{ animationDelay: "0.28s" }}>
              <a className="btn" href="#ideas">
                Browse the index ↓
              </a>
              <Link className="btn ghost" href="/budget">
                Open Budget Tool
              </Link>
            </div>
            <div className="hero-stats fade-up" style={{ animationDelay: "0.36s" }}>
              <div>
                <div className="n">
                  <CountUp target={7} suffix="bn+" />
                </div>
                <div className="l">wedding searches on Pinterest last year</div>
              </div>
              <div>
                <div className="n">
                  <CountUp target={16.7} decimals={1} suffix="bn" />
                </div>
                <div className="l">wedding ideas saved by couples</div>
              </div>
              <div>
                <div className="n">
                  <CountUp target={77} suffix="%" />
                </div>
                <div className="l">of couples plan their wedding visually</div>
              </div>
            </div>
          </div>

          <HeroSlideshow slides={slides} />
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>{TRENDS.map((t) => `${t.t.toUpperCase()} (${t.g})`).join("  ·  ")}  ·  </span>
            <span>{TRENDS.map((t) => `${t.t.toUpperCase()} (${t.g})`).join("  ·  ")}  ·  </span>
          </div>
        </div>

        <div className="trends">
          <span className="script">what couples are searching now</span>
          <h2>2026 Wedding Trends, by the Numbers</h2>
          <div className="trend-grid" id="trendGrid">
            {TRENDS.map((t, idx) => {
              const num = Number(t.g.replace(/[^0-9.]/g, "")) || 0;
              return (
                <div
                  key={t.t}
                  className="trend fade-up"
                  style={{ animationDelay: `${0.04 * (idx % 4)}s` }}
                >
                  <span className="trend-idx">{String(idx + 1).padStart(2, "0")}</span>
                  <div className="g">
                    <CountUp target={num} prefix="+" suffix="%" duration={1200} />
                  </div>
                  <div className="t">{t.t}</div>
                </div>
              );
            })}
          </div>
          <p className="src-note">
            Search growth: Pinterest Wedding Trends Report 2026. Average wedding cost $34,200 and
            median $18,231: The Knot 2026 Real Weddings Study and The Wedding Report.
          </p>
        </div>

        <div className="adslot" aria-hidden="true">
          <span>Advertisement</span>
        </div>

        <IdeasExplorer articles={articles} />

        <div className="band">
          <div className="band-head">
            <span className="script">planning method</span>
            <h2>Three steps to a calm, under-budget wedding</h2>
          </div>
          <div className="steps3">
            <div className="step3">
              <span className="n">01</span>
              <b>Pick your budget ceiling</b>
              <p>Start with $10k, $15k, or $25k line-item breakdowns before touring a single venue.</p>
            </div>
            <div className="step3">
              <span className="n">02</span>
              <b>Compare DIY vs hire</b>
              <p>See example florist, drapery, and catering numbers so you only spend where guests notice.</p>
            </div>
            <div className="step3">
              <span className="n">03</span>
              <b>Print &amp; execute</b>
              <p>Save clean timelines, seating sheets, and colour swatches ready for your wedding binder.</p>
            </div>
          </div>
        </div>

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
              Every guide here starts from a budget example — $10k, $15k or $25k — with modelled cost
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
