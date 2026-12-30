import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const output = new URL("../dist/", import.meta.url).pathname;
const source = await readFile(join(output, "index.html"), "utf8");
const origin = "https://vishn.pages.dev";

const routes = {
  product: {
    file: "product.html", path: "/product", title: "Product / Vishn",
    description: "Applied systems and working prototypes developed alongside Vishn research.",
    image: "/artwork/evolution-gate.svg"
  },
  research: {
    file: "research.html", path: "/research", title: "Research / Vishn",
    description: "Foundational research into general intelligence, learning, reasoning, mathematics, cybernetics and reliable agency.",
    image: "/artwork/research-capability-map.svg"
  },
  "research/general-intelligence": {
    file: "research/general-intelligence/index.html", path: "/research/general-intelligence",
    title: "General Intelligence Research Programme / Vishn",
    description: "A research agenda for representation, reasoning, memory, learning, planning, scientific discovery and broad capability evaluation.",
    image: "/artwork/research-capability-map.svg"
  },
  "research/exp-002": {
    file: "research/exp-002/index.html", path: "/research/exp-002",
    title: "Evidence-bound operational decisions / Vishn",
    description: "A synthetic experiment on evidence-bound decisions under delayed corrections, with correctness and blocking costs reported separately.",
    image: "/artwork/verification-lattice.svg", type: "article"
  },
  "research/exp-003": {
    file: "research/exp-003/index.html", path: "/research/exp-003",
    title: "Bitemporal authority selection / Vishn",
    description: "A six-history semantic counterexample study of valid time, transaction time and authority-ranked evidence.",
    image: "/artwork/research-state-dynamics.svg", type: "article", publishedTime: "2026-12-21"
  },
  "research/exp-004": {
    file: "research/exp-004/index.html", path: "/research/exp-004",
    title: "Correlated evidence and false independence / Vishn",
    description: "A 100-seed synthetic study of evidence aggregation under known source-copying dependence.",
    image: "/artwork/research-intervention-study.svg", type: "article", publishedTime: "2026-12-23"
  },
  "research/exp-006": {
    file: "research/exp-006/index.html", path: "/research/exp-006",
    title: "Provenance-aware operational state / Vishn",
    description: "A synthetic pilot and negative result for provenance-aware temporal state under operational faults.",
    image: "/artwork/r001-evidence-timeline.svg", type: "article", publishedTime: "2026-12-24"
  },
  "research/vishn-r001": {
    file: "research/vishn-r001/index.html", path: "/research/vishn-r001",
    title: "Verified intervention-based self-correction / Vishn",
    description: "A bounded synthetic evaluation of postcondition-verified intervention learning in a finite control environment.",
    image: "/artwork/research-kernel-loop.svg", type: "article", publishedTime: "2026-12-26"
  },
  policy: {
    file: "policy.html", path: "/policy", title: "Policy / Vishn",
    description: "The principles governing Vishn research, engineering, evidence, privacy, oversight and controlled execution.",
    image: "/vishn-logo.webp"
  },
  company: {
    file: "company.html", path: "/company", title: "Company / Vishn",
    description: "Vishn is an independent research and engineering organisation focused on the foundations of intelligent systems.",
    image: "/vishn-logo.webp"
  },
  contact: {
    file: "contact.html", path: "/contact", title: "Contact / Vishn",
    description: "Contact Vishn about research, reproducibility, engineering and evaluation.",
    image: "/vishn-logo.webp"
  },
  "research/exp-005": {
    file: "research/exp-005/index.html", path: "/research/exp-005",
    title: "The validation-to-effect gap / Vishn",
    description: "A working paper on the interval between final validation and external effect in agentic operations.",
    image: "/artwork/validation-to-effect-gap.svg", type: "article", publishedTime: "2026-12-28"
  },
  "research/comp-001": {
    file: "research/comp-001/index.html", path: "/research/comp-001",
    title: "Compositional program induction / Vishn",
    description: "A bounded experiment on identifying hidden primitive transformations and composing them on held-out programs.",
    image: "/artwork/comp-001-composition.svg", type: "article", publishedTime: "2026-12-30"
  },
  "research/r001": {
    file: "research/r001/index.html", path: "/research/r001",
    title: "Temporal outcome verification / Vishn",
    description: "A synthetic benchmark comparing five policies for closing operations under incomplete and changing evidence.",
    image: "/artwork/r001-evidence-timeline.svg", type: "article", publishedTime: "2026-12-30"
  },
  "research/evidence-gated-evolution": {
    file: "research/evidence-gated-evolution/index.html", path: "/research/evidence-gated-evolution",
    title: "Evidence-gated policy evolution / Vishn",
    description: "An engineering research note on bounded candidate search, holdout evaluation and authorised policy promotion.",
    image: "/artwork/evolution-gate.svg", type: "article", publishedTime: "2026-12-30"
  }
};

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function upsertMeta(html, kind, key, value) {
  const escaped = escapeAttribute(value);
  const pattern = new RegExp('<meta\\s+' + kind + '="' + key + '"[^>]*>', 'i');
  const tag = '<meta ' + kind + '="' + key + '" content="' + escaped + '">';
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, tag + "\n</head>");
}
function renderMetadata(html, metadata) {
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeAttribute(metadata.title) + "</title>");
  html = upsertMeta(html, "name", "description", metadata.description);
  html = upsertMeta(html, "property", "og:site_name", "Vishn");
  html = upsertMeta(html, "property", "og:type", metadata.type || "website");
  html = upsertMeta(html, "property", "og:title", metadata.title);
  html = upsertMeta(html, "property", "og:description", metadata.description);
  html = upsertMeta(html, "property", "og:image", origin + metadata.image);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", metadata.title);
  html = upsertMeta(html, "name", "twitter:description", metadata.description);
  html = upsertMeta(html, "name", "twitter:image", origin + metadata.image);
  const canonical = '<link rel="canonical" href="' + origin + metadata.path + '">';
  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(html)) html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonical);
  else html = html.replace(/<\/head>/i, canonical + "\n</head>");
  if (metadata.publishedTime) {
    html = upsertMeta(html, "property", "article:published_time", metadata.publishedTime);
    const articleData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": metadata.title,
      "description": metadata.description,
      "datePublished": metadata.publishedTime,
      "dateModified": metadata.publishedTime,
      "mainEntityOfPage": origin + metadata.path,
      "image": origin + metadata.image,
      "publisher": { "@type": "Organization", "name": "Vishn" }
    };
    const structuredData = '<script type="application/ld+json">' + JSON.stringify(articleData).replace(/</g, "\\u003c") + '</script>';
    html = html.replace(/<\/head>/i, structuredData + "\n</head>");
  }
  return html;
}

for (const metadata of Object.values(routes)) {
  const destination = join(output, metadata.file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, renderMetadata(source, metadata));
}
