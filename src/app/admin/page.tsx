"use client";

import ModerationPanel from "@/components/ModerationPanel";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { showToast } from "@/components/ScrollHelpers";
import {
  BUCKET,
  getSupabaseClient,
  photoUrl,
  TABLE,
  type ArticleRow,
} from "@/lib/supabase";

const ADMIN_CATS = [
  "Planning",
  "Budgets",
  "Decor",
  "Colours",
  "Activities",
  "Micro Weddings",
];

function slugify(s: string): string {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function resizeImageIfNeeded(file: File, maxWidth = 1400): Promise<Blob | File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = dataUrl;
    });
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.round(img.width * scale);
    const height = Math.round(img.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85)
    );
    return blob || file;
  } catch {
    return file;
  }
}

export default function AdminPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [rows, setRows] = useState<ArticleRow[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | number | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [cat, setCat] = useState("Planning");
  const [order, setOrder] = useState(0);
  const [metaText, setMetaText] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [imgPath, setImgPath] = useState("budget.jpg");
  const [altText, setAltText] = useState("");
  const [bodyJson, setBodyJson] = useState('[\n  {\n    "p": ""\n  }\n]');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [formErr, setFormErr] = useState("");
  const [saving, setSaving] = useState(false);

  const loadList = useCallback(async () => {
    const sb = getSupabaseClient();
    const { data } = await sb
      .from(TABLE)
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });
    setRows((data as ArticleRow[]) || []);
  }, []);

  const refreshSession = useCallback(async () => {
    const sb = getSupabaseClient();
    const { data } = await sb.auth.getSession();
    const session = data?.session;
    setUserEmail(session?.user?.email ?? null);
    setChecking(false);
    if (session) {
      await loadList();
    }
  }, [loadList]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginErr("");
    setLoggingIn(true);
    const sb = getSupabaseClient();
    const { error } = await sb.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoggingIn(false);
    if (error) {
      setLoginErr(error.message);
      return;
    }
    setPassword("");
    await refreshSession();
    showToast("Signed in ✓");
  }

  async function handleLogout() {
    const sb = getSupabaseClient();
    await sb.auth.signOut();
    setFormOpen(false);
    setEditingId(null);
    await refreshSession();
  }

  function openForm(r: ArticleRow | null) {
    setEditingId(r?.id ?? null);
    setTitle(r ? r.title : "");
    setSlug(r ? r.slug : "");
    setCat(r?.category || "Planning");
    setOrder(r?.featured_order || 0);
    setMetaText(
      r?.meta && Array.isArray(r.meta.meta) ? r.meta.meta.join(", ") : ""
    );
    setExcerpt(r?.excerpt || "");
    setImgPath(r?.image_path || "budget.jpg");
    setAltText(r?.alt_text || "");
    setBodyJson(JSON.stringify(r?.body || [{ p: "" }], null, 2));
    setPhotoFile(null);
    setFormErr("");
    setFormOpen(true);
  }

  async function handleDelete(r: ArticleRow) {
    if (!r.id) return;
    if (!window.confirm(`Delete “${r.title}”?`)) return;
    const sb = getSupabaseClient();
    const { error } = await sb.from(TABLE).delete().eq("id", r.id);
    if (error) {
      showToast(`Delete failed: ${error.message}`);
      return;
    }
    showToast("Deleted ✓");
    await loadList();
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setFormErr("");

    let bodyArr: unknown;
    try {
      bodyArr = JSON.parse(bodyJson || "[]");
    } catch (ex) {
      setFormErr(
        "Invalid JSON in Body: " + (ex instanceof Error ? ex.message : String(ex))
      );
      return;
    }

    const cleanSlug = slugify(slug);
    if (!cleanSlug) {
      setFormErr("Please enter a valid slug.");
      return;
    }

    setSaving(true);
    try {
      const sb = getSupabaseClient();
      let finalImgPath = imgPath.trim();

      if (photoFile) {
        const resized = await resizeImageIfNeeded(photoFile);
        const ext =
          resized instanceof File
            ? photoFile.name.split(".").pop() || "jpg"
            : "jpg";
        const uploadName = `${cleanSlug}.${ext}`;
        const { error: uploadError } = await sb.storage
          .from(BUCKET)
          .upload(uploadName, resized, {
            upsert: true,
            contentType: resized instanceof File ? photoFile.type : "image/jpeg",
          });
        if (uploadError) throw uploadError;
        finalImgPath = uploadName;
      }

      const payload = {
        slug: cleanSlug,
        title: title.trim(),
        category: cat,
        excerpt: excerpt.trim(),
        body: bodyArr,
        image_path: finalImgPath,
        alt_text: altText.trim() || null,
        meta: {
          meta: metaText
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
        },
        featured_order: Number(order) || 0,
      };

      const { error } = editingId
        ? await sb.from(TABLE).update(payload).eq("id", editingId)
        : await sb.from(TABLE).insert([payload]);

      if (error) {
        setFormErr(error.message);
        return;
      }

      setFormOpen(false);
      setEditingId(null);
      showToast("Saved ✓");
      await loadList();
    } catch (ex) {
      setFormErr(ex instanceof Error ? ex.message : String(ex));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="adm-wrap">
        <div className="adm-card">
          <h1 style={{ marginTop: 0 }}>The Budget Wedding Admin</h1>

          {checking ? (
            <p style={{ color: "var(--ink-soft)" }}>Checking session…</p>
          ) : !userEmail ? (
            <form onSubmit={handleLogin} style={{ maxWidth: "400px" }}>
              <p style={{ color: "var(--ink-soft,#666)" }}>
                Sign in with your Supabase account to add, edit, or delete articles.
              </p>
              {loginErr && <div className="adm-err">{loginErr}</div>}
              <div className="adm-field">
                <label htmlFor="adm-email">Email</label>
                <input
                  id="adm-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="adm-field">
                <label htmlFor="adm-password">Password</label>
                <input
                  id="adm-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="adm-btn" disabled={loggingIn}>
                {loggingIn ? "Signing in…" : "Sign in"}
              </button>
            </form>
          ) : (
            <div>
              <div className="adm-head">
                <span style={{ fontWeight: 600 }}>Signed in as {userEmail}</span>
                <div className="adm-btns">
                  <button
                    type="button"
                    className="adm-btn"
                    onClick={() => openForm(null)}
                  >
                    + Add article
                  </button>
                  <button
                    type="button"
                    className="adm-btn ghost"
                    onClick={handleLogout}
                  >
                    Sign out
                  </button>
                </div>
              </div>

              {formOpen && (
                <form className="adm-card" onSubmit={handleSave}>
                  <h2 style={{ marginTop: 0 }}>
                    {editingId ? "Edit article" : "Add article"}
                  </h2>
                  {formErr && <div className="adm-err">{formErr}</div>}
                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-title">Title</label>
                      <input
                        id="af-title"
                        type="text"
                        required
                        value={title}
                        onChange={(e) => {
                          const v = e.target.value;
                          setTitle(v);
                          if (editingId === null) setSlug(slugify(v));
                        }}
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-slug">Slug</label>
                      <input
                        id="af-slug"
                        type="text"
                        required
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-cat">Category</label>
                      <select
                        id="af-cat"
                        value={cat}
                        onChange={(e) => setCat(e.target.value)}
                      >
                        {ADMIN_CATS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-order">Featured order</label>
                      <input
                        id="af-order"
                        type="number"
                        value={order}
                        onChange={(e) => setOrder(parseInt(e.target.value, 10) || 0)}
                      />
                    </div>
                  </div>
                  <div className="adm-field">
                    <label htmlFor="af-meta">
                      Meta badges (comma-separated, e.g. Modelled breakdown, 50 guests)
                    </label>
                    <input
                      id="af-meta"
                      type="text"
                      value={metaText}
                      onChange={(e) => setMetaText(e.target.value)}
                    />
                  </div>
                  <div className="adm-field">
                    <label htmlFor="af-excerpt">Excerpt</label>
                    <textarea
                      id="af-excerpt"
                      rows={2}
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                    />
                  </div>
                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-photo">Upload photo (optional)</label>
                      <input
                        id="af-photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setPhotoFile(e.target.files?.[0] ?? null)
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-imgpath">Image filename in bucket</label>
                      <input
                        id="af-imgpath"
                        type="text"
                        placeholder="budget.jpg"
                        value={imgPath}
                        onChange={(e) => setImgPath(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="adm-field">
                    <label htmlFor="af-alt">
                      Alt text (optional — defaults to title)
                    </label>
                    <input
                      id="af-alt"
                      type="text"
                      value={altText}
                      onChange={(e) => setAltText(e.target.value)}
                    />
                  </div>
                  <div className="adm-field">
                    <label htmlFor="af-body">Body JSON array</label>
                    <textarea
                      id="af-body"
                      rows={8}
                      value={bodyJson}
                      onChange={(e) => setBodyJson(e.target.value)}
                    />
                  </div>
                  <div className="adm-btns">
                    <button type="submit" className="adm-btn" disabled={saving}>
                      {saving ? "Saving…" : "Save article"}
                    </button>
                    <button
                      type="button"
                      className="adm-btn ghost"
                      onClick={() => {
                        setFormOpen(false);
                        setEditingId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div id="admin-list">
                {rows.map((r) => (
                  <div key={String(r.id ?? r.slug)} className="adm-row">
                    <img src={photoUrl(r.image_path)} alt="" />
                    <div className="adm-info">
                      <b>{r.title}</b>
                      <span>
                        {r.category} · order {r.featured_order || 0}
                      </span>
                    </div>
                    <div className="adm-btns">
                      <button
                        type="button"
                        className="adm-btn ghost sm"
                        onClick={() => openForm(r)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="adm-btn danger sm"
                        onClick={() => handleDelete(r)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <ModerationPanel site="budget-wedding" />
        </div>
      </div>
    </section>
  );
}
