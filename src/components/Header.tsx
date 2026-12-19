"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  // Legacy hash redirects (#about, #privacy, #contact, #admin, #budget, #idea-...)
  useEffect(() => {
    function handleHash() {
      if (window.location.pathname !== "/") return;
      const h = window.location.hash;
      if (!h) return;
      const search = window.location.search;
      if (h.startsWith("#idea-")) {
        const slug = h.slice(6);
        if (slug) router.replace(`/idea/${slug}${search}`);
        return;
      }
      if (h === "#about") router.replace(`/about${search}`);
      else if (h === "#privacy") router.replace(`/privacy${search}`);
      else if (h === "#contact") router.replace(`/contact${search}`);
      else if (h === "#admin") router.replace(`/admin${search}`);
      else if (h === "#budget") router.replace(`/budget${search}`);
    }

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [router]);

  // Ctrl+K / Cmd+K Quick Find
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const input = document.getElementById("searchInput") as HTMLInputElement | null;
        if (pathname === "/" && input) {
          input.scrollIntoView({ behavior: "smooth", block: "center" });
          input.focus();
        } else {
          router.push("/?focus=search");
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [pathname, router]);

  const isIdeas = pathname === "/" || pathname.startsWith("/idea/");

  return (
    <header className="site">
      <div className="wrap site-in">
        <Link className="brand" href="/" aria-label="The Budget Wedding — home">
          <span className="brand-badge" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFF7EC"
              strokeWidth="1.8"
            >
              <circle cx="9.5" cy="13" r="6" />
              <circle cx="14.5" cy="13" r="6" />
              <path d="M12 2.5l-2.2 3h4.4L12 2.5z" fill="#E9C46A" stroke="none" />
            </svg>
          </span>
          <span className="brand-name">
            The <em>Budget</em> Wedding
          </span>
        </Link>
        <nav className="main" aria-label="Main">
          <Link href="/" className={isIdeas ? "on" : ""}>
            Ideas
          </Link>
          <Link href="/budget" className={pathname === "/budget" ? "on" : ""}>
            Budget Tool
          </Link>
          <Link href="/about" className={pathname === "/about" ? "on" : ""}>
            About
          </Link>
          <Link href="/contact" className={pathname === "/contact" ? "on" : ""}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
