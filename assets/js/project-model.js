/* Shared project normalisation — loaded by the public site (window global,
   via pages.js), the admin editor and the admin server (module.exports).
   The category keys here are the single source of truth; the admin editor
   derives its labels from them. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.PortfolioProjectModel = api;
})(typeof window !== "undefined" ? window : null, function () {
  var CATEGORIES = [
    { key: "data-analysis", label: "Data Analysis" },
    { key: "ml-nlp", label: "ML & NLP" },
    { key: "visualization", label: "Visualization" },
    { key: "developer-tools", label: "Developer Tools" },
    { key: "apps", label: "Apps" },
  ];
  var KEYS = CATEGORIES.map(function (item) { return item.key; });
  var KINDS = ["image", "chart", "app", "terminal", "workflow"];
  var ASSET_KINDS = ["image", "chart", "app"];

  function text(value) { return typeof value === "string" ? value.trim() : ""; }
  function isSafePreviewSrc(src) {
    if (src.indexOf("assets/img/projects/") !== 0 || src.indexOf("\\") > -1) return false;
    var decoded = src;
    for (var index = 0; index < 4; index += 1) {
      var next;
      try { next = decodeURIComponent(decoded); } catch (error) { return false; }
      if (next === decoded) break;
      decoded = next;
    }
    return decoded.indexOf("assets/img/projects/") === 0 &&
      decoded.indexOf("\\") === -1 &&
      decoded.split("/").indexOf("..") === -1;
  }
  function normalizePreview(raw) {
    raw = raw && typeof raw === "object" ? raw : {};
    var kind = KINDS.indexOf(raw.kind) > -1 ? raw.kind : "workflow";
    var src = text(raw.src), alt = text(raw.alt);
    var needsAsset = ASSET_KINDS.indexOf(kind) > -1;
    var valid = !needsAsset || (isSafePreviewSrc(src) && alt);
    return { kind: kind, src: valid && needsAsset ? src : "", alt: valid && needsAsset ? alt : "", fallback: !valid || !needsAsset };
  }
  function normalizeProject(raw) {
    raw = raw && typeof raw === "object" ? raw : {};
    var categories = Array.isArray(raw.categories) ? raw.categories : [];
    categories = categories.filter(function (key, index) { return KEYS.indexOf(key) > -1 && categories.indexOf(key) === index; });
    return { repo: text(raw.repo), owner: text(raw.owner), report: text(raw.report), private: raw.private === true, featured: raw.featured === true, highlight: text(raw.highlight), categories: categories, preview: normalizePreview(raw.preview) };
  }
  return { CATEGORIES: CATEGORIES, normalizePreview: normalizePreview, normalizeProject: normalizeProject };
});
