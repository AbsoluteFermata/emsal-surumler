// Point the download buttons at the latest release's files (GitHub API); links stay as they are if it fails
(() => {
  const REPO = "AbsoluteFermata/emsal-surumler";
  const mb = n => `${Math.round(n / 1e6)} MB`;
  const isMac = /Mac/i.test(navigator.platform || navigator.userAgent);
  document.querySelectorAll(isMac ? "[data-dl=mac]" : "[data-dl=win]").forEach(a => a.classList.add("mine"));
  const set = (sel, f) => document.querySelectorAll(sel).forEach(f);
  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(rel => {
      const pick = (re, os, what) => {
        const a = rel.assets.find(x => re.test(x.name));
        set(`[data-dl=${os}]`, el => { if (a) el.href = a.browser_download_url; });
        set(`[data-size=${os}]`, el => { el.textContent = a ? `${what}, ${mb(a.size)}` : `${what}: bu sürümde yok`; });
      };
      pick(/^EmsalKurulum.*\.exe$/, "win", "Windows 10 ve 11");
      pick(/^Emsal-mac.*\.zip$/, "mac", "Apple Silicon");
      const day = new Date(rel.published_at).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
      set("[data-ver]", el => { el.textContent = `Sürüm ${rel.tag_name.replace(/^v/, "")} · ${day}`; });
    })
    .catch(() => set("[data-ver]", el => { el.textContent = "Son sürüm okunamadı; düğmeler sürümler sayfasını açar."; }));
})();
