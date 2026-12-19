import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleActions from "@/components/ArticleActions";
import CommentsAndRatings from "@/components/CommentsAndRatings";
import ReadingTools from "@/components/ReadingTools";
import AuthorBox from "@/components/AuthorBox";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import QuickBudgetCalc from "@/components/QuickBudgetCalc";
import { buildArticleJsonLd } from "@/lib/ld";
import {
  fetchAllArticles,
  fetchArticleBySlug,
  SITE_URL,
  type BodyBlock,
} from "@/lib/supabase";

export const revalidate = 60;

export async function generateStaticParams() {
  const articles = await fetchAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchArticleBySlug(slug);
  if (!article) {
    return {
      title: "Idea Not Found",
    };
  }

  const url = `${SITE_URL}/idea/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: `${article.title} | The Budget Wedding`,
      description: article.excerpt,
      url,
      images: article.img
        ? [
            {
              url: article.img,
              alt: article.alt || article.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | The Budget Wedding`,
      description: article.excerpt,
      images: article.img ? [article.img] : [],
    },
  };
}

function renderBlock(b: BodyBlock, idx: number) {
  if (b.p !== undefined && b.note) {
    return (
      <div key={idx}>
        <p className="fade" dangerouslySetInnerHTML={{ __html: b.p }} />
        <p className="table-note fade" dangerouslySetInnerHTML={{ __html: b.note }} />
      </div>
    );
  }
  if (b.p !== undefined) {
    return <p key={idx} className="fade" dangerouslySetInnerHTML={{ __html: b.p }} />;
  }
  if (b.h) {
    return <h3 key={idx} className="fade" dangerouslySetInnerHTML={{ __html: b.h }} />;
  }
  if (b.list) {
    return (
      <ul key={idx} className="fade">
        {b.list.map((li, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: li }} />
        ))}
      </ul>
    );
  }
  if (b.tip) {
    return <div key={idx} className="tip fade" dangerouslySetInnerHTML={{ __html: b.tip }} />;
  }
  if (b.swatches) {
    return (
      <div key={idx} className="swatches fade">
        {b.swatches.map(([label, color], i) => (
          <div key={i} className="sw" style={{ background: color }}>
            {label}
          </div>
        ))}
      </div>
    );
  }
  if (b.table) {
    const t = b.table;
    return (
      <div key={idx} className="table-wrap fade">
        <table className="cost">
          <thead>
            <tr>
              {t.head.map((c, i) => (
                <th key={i} className={i > 0 ? "num" : undefined}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, rIdx) => (
              <tr key={rIdx}>
                {r.map((c, i) => (
                  <td key={i} className={i > 0 ? "num" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
            {t.total && (
              <tr className="total">
                {t.total.map((c, i) => (
                  <td key={i} className={i > 0 ? "num" : undefined}>
                    {c}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

export default async function IdeaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await fetchArticleBySlug(slug);
  if (!article) notFound();

  const allArticles = await fetchAllArticles();
  const sameCategory = allArticles.filter(
    (x) => x.slug !== article.slug && x.cat === article.cat
  );
  const otherCategories = allArticles.filter(
    (x) => x.slug !== article.slug && x.cat !== article.cat
  );
  const related = [...sameCategory, ...otherCategories].slice(0, 4);

  const url = `${SITE_URL}/idea/${article.slug}`;
  const ld = buildArticleJsonLd(article, url);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <section>
        <Breadcrumbs
          siteUrl={SITE_URL}
          homeLabel="Wedding Ideas"
          category={article.cat}
          title={article.title}
          currentUrl={url}
        />
        <ReadingTools
          site="budget-wedding"
          slug={article.slug}
          title={article.title}
          containerSelector=".a-body"
        />

        <div className="article-hero">
          <img src={article.img} alt={article.alt || article.title} />
        </div>

        <div className="article-head">
          <span className="tag">{article.cat}</span>
          <h1>{article.title}</h1>
          <p className="meta">{article.meta.join(" · ")}</p>
        </div>

        <ArticleActions title={article.title} url={url} image={article.img} />

        <div className="a-body">{article.body.map(renderBlock)}</div>

        <QuickBudgetCalc />

        <AuthorBox
          siteName="The Budget Wedding"
          nicheLine="Real wedding budget breakdowns, DIY decor ideas, and practical planning guides without the fluff."
        />

        <CommentsAndRatings site="budget-wedding" slug={article.slug} itemLabel="idea" />

        <AdSlot />

        <div className="toolbar">
          <span className="script">keep planning</span>
          <h2>More Ideas</h2>
        </div>
        <div className="grid" id="moreGrid">
          {related.map((a, i) => (
            <Link
              key={a.slug}
              className="card"
              href={`/idea/${a.slug}`}
              style={{ animationDelay: `${(i % 8) * 0.07}s` }}
            >
              <span className="ph">
                <img src={a.img} alt={a.alt || a.title} loading="lazy" />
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
      </section>
    </>
  );
}
