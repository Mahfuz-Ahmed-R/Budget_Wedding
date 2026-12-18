"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATS, type Article } from "@/lib/supabase";

const PER_PAGE = 12;

export default function IdeasExplorer({ articles }: { articles: Article[] }) {
  const [cat, setCat] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
    if (params.get("focus") === "search" && searchRef.current) {
      searchRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      searchRef.current.focus();
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const okCat = cat === "All" || a.cat === cat;
      const okQ =
        !q || `${a.title} ${a.excerpt} ${a.cat}`.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [articles, cat, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, pages);
  const slice = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function goToPage(nextPage: number) {
    setPage(nextPage);
    toolbarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <div className="toolbar" id="ideas" ref={toolbarRef}>
        <span className="script">start planning</span>
        <h2>Wedding Ideas &amp; Guides</h2>
        <div className="search-row">
          <label className="search-box">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.8-3.8" />
            </svg>
            <input
              ref={searchRef}
              id="searchInput"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search ideas — try “drapery”, “checklist”, “opalite”…"
              aria-label="Search wedding ideas"
            />
            <kbd>Ctrl K</kbd>
          </label>
        </div>
        <div className="chips" id="chipRow" role="group" aria-label="Filter by category">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${c === cat ? "on" : ""}`}
              onClick={() => {
                setCat(c);
                setPage(1);
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid" id="cardGrid">
        {slice.map((a, i) => (
          <Link
            key={a.slug}
            className="card"
            href={`/idea/${a.slug}`}
            style={{ animationDelay: `${(i % 8) * 0.07}s` }}
          >
            <span className="ph">
              {a.img ? (
                <Image
                  src={a.img}
                  alt={a.alt || a.title}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px"
                />
              ) : null}
            </span>
            <span className="bd">
              <span className="tag">{a.cat}</span>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <span className="meta">
                {a.meta.map((m, idx) => (
                  <span key={idx}>{m}</span>
                ))}
              </span>
            </span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty" id="emptyMsg">
          No ideas match that search. Try “budget”, “decor” or clear the category filter.
        </div>
      )}

      {pages > 1 && (
        <div className="pager" id="pager">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => goToPage(safePage - 1)}
          >
            ← Prev
          </button>
          {Array.from({ length: pages }, (_, idx) => idx + 1).map((p) => (
            <button
              key={p}
              type="button"
              className={p === safePage ? "on" : ""}
              onClick={() => goToPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage === pages}
            onClick={() => goToPage(safePage + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </>
  );
}
