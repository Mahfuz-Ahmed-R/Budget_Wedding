import { SITE_URL, type Article } from "./supabase";

export function buildArticleJsonLd(article: Article, url: string) {
  const datePublished = article.created_at
    ? article.created_at.slice(0, 10)
    : "2026-12-02";
  const dateModified = article.updated_at
    ? article.updated_at.slice(0, 10)
    : datePublished;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.img ? [article.img] : [],
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: "Mahfuz Ahmed",
    },
    publisher: {
      "@type": "Organization",
      name: "The Budget Wedding",
    },
    mainEntityOfPage: url,
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "The Budget Wedding",
    url: SITE_URL,
    description:
      "The Budget Wedding — beautiful wedding ideas, modelled budget breakdowns, free checklists and the 2026 Pinterest trends, without the $34,200 price tag.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
