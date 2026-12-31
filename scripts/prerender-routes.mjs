import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

const output = new URL("../dist/", import.meta.url).pathname;
const source = await readFile(join(output, "index.html"), "utf8");
const origin = "https://vishn.pages.dev";

const routes = {
  systems: {
    file: "systems.html", path: "/systems", title: "Systems / Vishn",
    description: "The current engineering foundation and its documented capability boundaries.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg"
  },
  research: {
    file: "research.html", path: "/research", title: "Research / Vishn",
    description: "Three connected studies of evidence dependence, delayed corrections and decision validity at the boundary of action.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg"
  },
  "research/general-intelligence": {
    file: "research/general-intelligence/index.html", path: "/research/general-intelligence",
    title: "General intelligence / Vishn",
    description: "A research agenda for representation, reasoning, memory, learning, planning, scientific discovery and broad capability evaluation.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg"
  },
  "research/exp-002": {
    file: "research/exp-002/index.html", path: "/research/exp-002",
    title: "Evidence-bound decisions / Vishn",
    description: "A 50,000-case synthetic study of evidence-bound decisions under delayed corrections, reporting false authorisation and blocking costs separately.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg", type: "article"
  },
  "research/exp-003": {
    file: "research/exp-003/index.html", path: "/research/exp-003",
    title: "EXP-003 / Vishn",
    description: "A six-history semantic counterexample study of valid time, transaction time and authority-ranked evidence.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg", type: "article", publishedTime: "2026-12-21"
  },
  "research/exp-004": {
    file: "research/exp-004/index.html", path: "/research/exp-004",
    title: "Correlated evidence / Vishn",
    description: "A 300,000-case synthetic study of source dependence and evidence aggregation under known copying conditions.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg", type: "article", publishedTime: "2026-12-23"
  },
  "research/exp-006": {
    file: "research/exp-006/index.html", path: "/research/exp-006",
    title: "EXP-006 / Vishn",
    description: "A synthetic pilot and negative result for provenance-aware temporal state under operational faults.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg", type: "article", publishedTime: "2026-12-24"
  },
  "research/vishn-r001": {
    file: "research/vishn-r001/index.html", path: "/research/vishn-r001",
    title: "VISHN-R001 / Vishn",
    description: "A bounded synthetic evaluation of postcondition-verified intervention learning in a finite control environment.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg", type: "article", publishedTime: "2026-12-26"
  },
  policy: {
    file: "policy.html", path: "/policy", title: "Policy / Vishn",
    description: "The standards Vishn intends its research, engineering, public claims, data practices and controlled execution to meet.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg"
  },
  conjectures: {
    file: "conjectures.html", path: "/conjectures", title: "Conjectures / Vishn",
    description: "Open research propositions from Vishn, each stated with a test that could revise or reject it.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg"
  },
  company: {
    file: "company.html", path: "/company", title: "Company / Vishn",
    description: "Vishn is an independent research effort investigating how intelligent systems learn, reason, remember and act.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg"
  },
  "research/exp-005": {
    file: "research/exp-005/index.html", path: "/research/exp-005",
    title: "Decision validity / Vishn",
    description: "A formal working paper on the validation-to-effect gap in delegated software agents.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg", type: "article", publishedTime: "2026-12-30"
  },
  "research/genesis-001": { file: "research/genesis-001/index.html", path: "/research/genesis-001", title: "GENESIS-001 / Vishn", description: "A technical record of the evidence-gated experiment runtime and its current limits.", image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg", type: "article", publishedTime: "2026-12-24" },
  "research/vsk-001": { file: "research/vsk-001/index.html", path: "/research/vsk-001", title: "VSK-001 / Vishn", description: "A technical record of the bounded task-execution kernel and its current limits.", image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg", type: "article", publishedTime: "2026-12-24" },
  "research/ced-001": { file: "research/ced-001/index.html", path: "/research/ced-001", title: "CED-001 / Vishn", description: "A technical record of a finite declarative formalism for typed entities, state, guarded transitions and invariants.", image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/RobertHookeMicrographia1665.jpg", type: "article", publishedTime: "2026-12-24" },
  "research/comp-001": {
    file: "research/comp-001/index.html", path: "/research/comp-001",
    title: "COMP-001 / Vishn",
    description: "A bounded experiment on identifying hidden primitive transformations and composing them on held-out programs.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Micrographia_Schem_11.jpg", type: "article", publishedTime: "2026-12-30"
  },
  "research/evidence-gated-evolution": {
    file: "research/evidence-gated-evolution/index.html", path: "/research/evidence-gated-evolution",
    title: "Evidence-gated evolution / Vishn",
    description: "An engineering research note on bounded candidate search, holdout evaluation and authorised policy promotion.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Istambul_observatory_in_1577.jpg", type: "article", publishedTime: "2026-12-30"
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
  const imageUrl = metadata.image.startsWith("http") ? metadata.image : origin + metadata.image;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeAttribute(metadata.title) + "</title>");
  html = upsertMeta(html, "name", "description", metadata.description);
  html = upsertMeta(html, "property", "og:site_name", "Vishn");
  html = upsertMeta(html, "property", "og:type", metadata.type || "website");
  html = upsertMeta(html, "property", "og:title", metadata.title);
  html = upsertMeta(html, "property", "og:description", metadata.description);
  html = upsertMeta(html, "property", "og:image", imageUrl);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", metadata.title);
  html = upsertMeta(html, "name", "twitter:description", metadata.description);
  html = upsertMeta(html, "name", "twitter:image", imageUrl);
  const canonicalPath = metadata.path.startsWith('/research/') ? metadata.path + '/' : metadata.path;
  const canonical = '<link rel="canonical" href="' + origin + canonicalPath + '">';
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
      "mainEntityOfPage": origin + canonicalPath,
      "image": imageUrl,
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
