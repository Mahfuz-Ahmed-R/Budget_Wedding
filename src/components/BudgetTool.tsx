"use client";

import Link from "next/link";
import { useState } from "react";

const SPLIT: [string, number][] = [
  ["Venue", 29],
  ["Catering", 24],
  ["Photo & video", 12],
  ["Attire & beauty", 10],
  ["Flowers & decor", 9],
  ["Music", 6],
  ["Cake", 3],
  ["Stationery", 2],
  ["Buffer", 5],
];

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function BudgetTool() {
  const [total, setTotal] = useState(15000);
  const [guests, setGuests] = useState(100);

  const safeGuests = Math.max(1, guests || 1);
  const perGuest = money((total * 0.24) / safeGuests) + " per guest";

  return (
    <section>
      <div className="toolbar">
        <span className="script">know your numbers</span>
        <h2>The $15,000 Budget Tool</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: "44rem", margin: "8px 0 0" }}>
          Move the slider to your own budget. The split uses the modelled shape of wedding spending —
          venue 29% and catering 24% of the total, per The Knot — with a 5% buffer kept back for
          surprises.
        </p>
      </div>
      <div className="tool">
        <div className="tool-grid">
          <div>
            <label htmlFor="budgetRange">Total wedding budget</label>
            <div className="big-num" id="budgetOut">
              {money(total)}
            </div>
            <input
              type="range"
              id="budgetRange"
              min={5000}
              max={50000}
              step={500}
              value={total}
              onChange={(e) => setTotal(parseInt(e.target.value, 10))}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: ".8rem",
                color: "var(--ink-soft)",
              }}
            >
              <span>$5,000</span>
              <span>$50,000</span>
            </div>
            <label htmlFor="guestInput" style={{ marginTop: "20px" }}>
              Number of guests
            </label>
            <input
              type="number"
              id="guestInput"
              min={10}
              max={400}
              step={5}
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value, 10) || 1)}
            />
            <p style={{ color: "var(--ink-soft)", fontSize: ".9rem", marginTop: "16px" }}>
              Catering works out to{" "}
              <b id="perGuest" style={{ color: "var(--plum)" }}>
                {perGuest}
              </b>{" "}
              at this budget. The full guide behind this tool:{" "}
              <Link href="/idea/budget-15000">How to Plan a $15,000 Wedding</Link>.
            </p>
          </div>
          <div id="barChart" aria-label="Budget breakdown bars">
            {SPLIT.map(([name, pct]) => {
              const amt = (total * pct) / 100;
              return (
                <div key={name} className="bar-row">
                  <span className="nm">
                    {name} · {pct}%
                  </span>
                  <span className="bar-track">
                    <span className="bar-fill" style={{ width: `${(pct / 29) * 100}%` }} />
                  </span>
                  <span className="amt">{money(amt)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="adslot" aria-hidden="true">
        <span>Advertisement</span>
      </div>
    </section>
  );
}
