import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "About",
  description:
    "About The Budget Wedding — modelled numbers, DIY-versus-hire comparisons, free printables, and 2026 Pinterest wedding trends.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <section>
      <div className="page">
        <span className="script" style={{ fontSize: "1.8rem", color: "var(--plum)" }}>
          plan it beautifully…
        </span>
        <h1>About The Budget Wedding</h1>
        <p>
          The average US wedding now costs $34,200 — but the median couple spends $18,231, and
          plenty spend far less. The gap between those numbers is where this site lives.
        </p>
        <p>
          Every guide here starts from a budget example — $10k, $15k or $25k — with modelled cost tables,
          DIY-versus-hire comparisons and free printables, built around the styles couples are
          loving for 2026.
        </p>
        <h2>What every guide promises</h2>
        <ul>
          <li>
            <strong>Modelled numbers first.</strong> Budget splits are examples to adapt. Published-study figures are named where used, and local vendor prices must be checked before booking.
          </li>
          <li>
            <strong>DIY versus hire, honestly.</strong> We say what is worth doing yourself and what
            is worth paying a professional for.
          </li>
          <li>
            <strong>Free printables.</strong> Checklists and games you can print at home, with no
            sign-up.
          </li>
          <li>
            <strong>2026 trends, not last year&apos;s.</strong> Drapery backdrops, plum and olive,
            opalite — the styles couples are actually saving right now.
          </li>
        </ul>
        <h2>Who writes The Budget Wedding</h2>
        <p>
          <strong>Mahfuz Ahmed</strong> — Personal finance and wedding-budget researcher. Mahfuz
          builds modelled budget breakdowns, DIY-versus-hire costs, and printable checklists so
          couples can plan a memorable day without starting marriage in debt.
        </p>
        <h2>How this site makes money</h2>
        <p>
          The Budget Wedding is free to read. The site is supported by display advertising served by
          Google AdSense — the ads you see on the pages help pay for the guides and printables. We
          do not sell anything here, and we do not ask you to create an account.
        </p>
        <p>
          Questions about a guide, a budget number, or a trend we should cover?{" "}
          <Link href="/contact">Send us a message</Link>.
        </p>
      </div>
    </section>
  );
}
