import Link from "next/link";
import SocialShare from "@/components/SocialShare";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap foot-cols">
        <div className="foot-brand">
          <b>The Budget Wedding</b>
          <p>
            Quiet-luxury wedding planning at $10k, $15k and $25k — modelled budget breakdowns, printable checklists, and 2026 Pinterest trends.
          </p>
          <SocialShare compact label="Share with friends" />
        </div>
        <div>
          <span className="foot-head">Planning</span>
          <ul className="foot-list">
            <li><Link href="/#ideas">All Ideas</Link></li>
            <li><Link href="/budget">Budget Calculator</Link></li>
            <li><Link href="/#trendGrid">2026 Trends</Link></li>
          </ul>
        </div>
        <div>
          <span className="foot-head">Categories</span>
          <ul className="foot-list">
            <li><Link href="/?q=Decor#ideas">Decor &amp; Tables</Link></li>
            <li><Link href="/?q=Colours#ideas">Colour Palettes</Link></li>
            <li><Link href="/?q=Micro#ideas">Micro Weddings</Link></li>
          </ul>
        </div>
        <div>
          <span className="foot-head">Publication</span>
          <ul className="foot-list">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} The Budget Wedding</span>
        <span>
          Trend data: Pinterest Wedding Trends Report 2026 · Costs: The Knot 2026 Real Weddings Study
        </span>
      </div>
    </footer>
  );
}
