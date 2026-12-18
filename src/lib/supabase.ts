import { cache } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import fallbackData from "@/data/fallback.json";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://uienjtdtsyeppurzwqwt.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpZW5qdGR0c3llcHB1cnp3cXd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDk0MDIsImV4cCI6MjExMTcyNTQwMn0.wsolwTp9jiP-7qATcS3X0m8v6x7WYamHoBsipospEVE";
export const BUCKET = "budget-wedding-images";
export const TABLE = "budget_wedding_posts";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://budgetwedding-five.vercel.app";

export const CATS = [
  "All",
  "Planning",
  "Budgets",
  "Decor",
  "Colours",
  "Activities",
  "Micro Weddings",
] as const;

export const TRENDS = [
  { g: "+2,710%", t: "Opalite aesthetic" },
  { g: "+1,510%", t: "Drapery backdrop" },
  { g: "+1,380%", t: "Plum & olive wedding" },
  { g: "+1,115%", t: "Jazz club wedding" },
  { g: "+870%", t: "Flower bar set-up" },
  { g: "+750%", t: "Stained glass arch" },
  { g: "+720%", t: "Unique wedding activities" },
  { g: "+685%", t: "Opalescent aesthetic" },
  { g: "+630%", t: "Plum wedding theme" },
  { g: "+555%", t: "Book wall backdrop" },
  { g: "+515%", t: "Fig wedding" },
  { g: "+210%", t: "Printable wedding games" },
] as const;

export interface BodyTable {
  head: string[];
  rows: string[][];
  total?: string[];
}

export interface BodyBlock {
  p?: string;
  note?: string;
  h?: string;
  list?: string[];
  tip?: string;
  swatches?: [string, string][];
  table?: BodyTable;
}

export interface ArticleRow {
  id?: string | number;
  slug: string;
  category?: string | null;
  image_path?: string | null;
  alt_text?: string | null;
  title: string;
  excerpt?: string | null;
  meta?: { meta?: string[] } | null;
  body?: BodyBlock[] | null;
  featured_order?: number | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface Article {
  _id?: string | number;
  id: string;
  slug: string;
  cat: string;
  img: string;
  image_path: string;
  alt: string;
  title: string;
  excerpt: string;
  meta: string[];
  body: BodyBlock[];
  featured_order: number;
  created_at?: string;
  updated_at?: string;
}

export function photoUrl(imagePath?: string | null): string {
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath) || imagePath.startsWith("data:")) {
    return imagePath;
  }
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${imagePath}`;
}

export function mapRow(r: ArticleRow): Article {
  const m = r.meta || {};
  return {
    _id: r.id,
    id: r.slug,
    slug: r.slug,
    cat: r.category || "Planning",
    img: photoUrl(r.image_path),
    image_path: r.image_path || "",
    alt: r.alt_text || r.title,
    title: r.title,
    excerpt: r.excerpt || "",
    meta: Array.isArray(m.meta) ? m.meta : [],
    body: Array.isArray(r.body) ? r.body : [],
    featured_order: r.featured_order || 0,
    created_at: r.created_at || undefined,
    updated_at: r.updated_at || undefined,
  };
}

let browserClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    if (!browserClient) {
      browserClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return browserClient;
  }
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

export function getFallbackArticles(): Article[] {
  return (fallbackData as ArticleRow[]).map(mapRow);
}

export const fetchAllArticles = cache(async (): Promise<Article[]> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from(TABLE)
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return getFallbackArticles();
    }
    return (data as ArticleRow[]).map(mapRow);
  } catch {
    return getFallbackArticles();
  }
});

export const fetchArticleBySlug = cache(async (slug: string): Promise<Article | null> => {
  try {
    const sb = getSupabaseClient();
    const { data, error } = await sb
      .from(TABLE)
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data) {
      return mapRow(data as ArticleRow);
    }
  } catch {
    // fall back to local JSON
  }
  return getFallbackArticles().find((a) => a.slug === slug) || null;
});
