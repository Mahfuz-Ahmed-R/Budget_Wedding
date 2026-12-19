export function resolveLegacyHash(
  hash: string,
  search: string,
  pathname = "/"
): string | null {
  if (pathname && pathname !== "/") return null;
  const raw = (hash || "").replace(/^#/, "").trim();
  if (!raw) return null;

  let targetPath: string | null = null;
  if (
    raw === "about" ||
    raw === "privacy" ||
    raw === "contact" ||
    raw === "admin" ||
    raw === "budget"
  ) {
    targetPath = `/${raw}`;
  } else if (raw.startsWith("idea-")) {
    const slug = raw.slice(5).replace(/\/+$/, "");
    if (slug && !/[/?#]/.test(slug)) {
      targetPath = `/idea/${slug}`;
    }
  }

  if (!targetPath) return null;
  const params = new URLSearchParams(search || "");
  const qs = params.toString();
  return qs ? `${targetPath}?${qs}` : targetPath;
}

export const LEGACY_HASH_BOOTSTRAP_SCRIPT = `(function(){try{var p=window.location.pathname;if(p&&p!=="/")return;var h=(window.location.hash||"").replace(/^#/,"").trim();if(!h)return;var t=null;if(h==="about"||h==="privacy"||h==="contact"||h==="admin"||h==="budget"){t="/"+h;}else if(h.indexOf("idea-")===0){var s=h.slice(5).replace(/\\/+$/,"");if(s&&!/[\\/?#]/.test(s))t="/idea/"+s;}if(!t)return;var qs=new URLSearchParams(window.location.search||"").toString();document.documentElement.style.visibility="hidden";window.location.replace(qs?t+"?"+qs:t);}catch(e){}})();`;
