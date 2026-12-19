"use client";

import Link from "next/link";
import { useState } from "react";

export default function QuickBudgetCalc() {
  const [budget, setBudget] = useState(15000);
  const [guests, setGuests] = useState(100);
  const safeGuests = Math.max(1, guests);
  const venue = Math.round(budget * 0.29);
  const catering = Math.round(budget * 0.24);
  const perGuest = Math.round(catering / safeGuests);

  return (
    <aside className="quick-calc" aria-label="Quick wedding budget estimator">
      <div className="quick-calc-head">
        <div>
          <span className="zone-kicker">Budget Estimator</span>
          <h3>Quick split for ${budget.toLocaleString("en-US")}</h3>
        </div>
        <Link className="btn ghost" href="/budget">
          Full Budget Tool →
        </Link>
      </div>
      <div className="quick-calc-inputs">
        <label className="quick-calc-slider">
          <span>Total budget: <strong>${budget.toLocaleString("en-US")}</strong></span>
          <input
            type="range"
            min={3000}
            max={50000}
            step={500}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
        </label>
        <label className="quick-calc-slider">
          <span>Guests: <strong>{guests}</strong></span>
          <input
            type="range"
            min={10}
            max={250}
            step={5}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="quick-calc-stats">
        <div>
          <span>Venue (29%)</span>
          <strong>${venue.toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>Catering (24%)</span>
          <strong>${catering.toLocaleString("en-US")} (${perGuest}/guest)</strong>
        </div>
      </div>
    </aside>
  );
}
