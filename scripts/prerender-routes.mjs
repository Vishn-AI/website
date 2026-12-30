import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const output = new URL("../dist/", import.meta.url).pathname;
const source = await readFile(join(output, "index.html"), "utf8");
const origin = "https://vishn.pages.dev";

const routes = {
  product: {
    file: "product.html", path: "/product", title: "Product / Vishn",
    description: "Explore the public evaluation workspace for investigating operational questions, analysing supplied records and producing reviewable work.",
    image: "/artwork/evolution-gate.svg"
  },
  research: {
    file: "research.html", path: "/research", title: "Research / Vishn",
    description: "Research programmes, working papers, experiments and engineering notes from Vishn.",
    image: "/artwork/research-capability-map.svg"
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
    html = html.replace(/<\\/head>/i, structuredData + "\\n</head>");
  }
  return html;
}

for (const metadata of Object.values(routes)) {
  const destination = join(output, metadata.file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, renderMetadata(source, metadata));
}
