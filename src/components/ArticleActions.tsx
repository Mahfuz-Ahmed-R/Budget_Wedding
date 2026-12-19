"use client";

import { showToast } from "@/components/ScrollHelpers";
import SocialShare from "@/components/SocialShare";

interface ArticleActionsProps {
  title: string;
  url: string;
  image: string;
}

export default function ArticleActions({ title, url, image }: ArticleActionsProps) {
  const pinterestHref = `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(
    url
  )}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(title)}`;

  async function handleCopy() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast("Link copied ✓");
    } catch {
      showToast("Copy failed — copy the URL from your address bar");
    }
  }

  return (
    <div className="article-actions">
      <a
        className="btn small"
        href={pinterestHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        Save to Pinterest
      </a>
      <button
        type="button"
        className="btn ghost small"
        onClick={() => window.print()}
      >
        Print
      </button>
      <button type="button" className="btn ghost small" onClick={handleCopy}>
        Copy Link
      </button>
      <SocialShare title={title} url={url} onToast={showToast} />
    </div>
  );
}
