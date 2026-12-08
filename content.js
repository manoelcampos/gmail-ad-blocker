// Gmail CSS class names are obfuscated and change often,
// so ads are found by the "Ad" badge text Gmail shows before the subject.
const AD_LABELS = new Set(["Ad", "Ads", "Sponsored", "Anúncio", "Anúncios", "Patrocinado"]);

function isAdLabel(text) {
  return AD_LABELS.has(text.trim());
}

function hideAdRows(root) {
  for (const span of root.querySelectorAll("tr span")) {
    // shortcut: an email whose whole subject is "Ad" would also be hidden; rare enough to ignore.
    if (span.childElementCount === 0 && isAdLabel(span.textContent)) {
      span.closest("tr").style.display = "none";
    }
  }
}

if (typeof document !== "undefined") {
  hideAdRows(document);
  new MutationObserver(() => hideAdRows(document))
    .observe(document.body, { childList: true, subtree: true });
}

if (typeof module !== "undefined") module.exports = { isAdLabel };
