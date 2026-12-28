import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = new URL("../dist/", import.meta.url).pathname;
const source = await readFile(join(output, "index.html"), "utf8");

const routes = {
  product: {
    title: "Systems / Vishn",
    description: "VIDH is a bounded workspace for investigating business operations, assessing supplied records and preparing reviewable work."
  },
  research: {
    title: "Research / Vishn",
    description: "Research at Vishn on representation, memory, reasoning, decision validity and reliable execution."
  },
  policy: {
    title: "Policy / Vishn",
    description: "The principles governing Vishn research, engineering, evidence, privacy, oversight and controlled execution."
  },
  company: {
    title: "Company / Vishn",
    description: "Vishn is an independent research and engineering company focused on the foundations of intelligent systems."
  },
  contact: {
    title: "Contact / Vishn",
    description: "Contact Vishn about research, reproducibility, engineering and evaluation."
  }
};

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

for (const [route, metadata] of Object.entries(routes)) {
  let html = source;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeAttribute(metadata.title) + "</title>");
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i,
    '<meta name="description" content="' + escapeAttribute(metadata.description) + '">');
  const directory = join(output, route);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), html);
}
