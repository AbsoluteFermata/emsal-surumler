// Point the download buttons at the latest release's files (GitHub API); if it cannot be read they open the releases page
fetch("https://api.github.com/repos/AbsoluteFermata/emsal-surumler/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(rel => {
    for (const [os, re] of [["win", /^EmsalKurulum.*\.exe$/], ["mac", /^Emsal-mac.*\.zip$/]]) {
      const a = rel.assets.find(x => re.test(x.name)); if (a) document.querySelectorAll(`[data-dl=${os}]`).forEach(el => { el.href = a.browser_download_url; });
    }
  }).catch(() => {});
