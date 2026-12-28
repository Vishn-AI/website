const pages = {
  "/": {
    title: "Home / Vishn",
    description: "Vishn is an independent research and engineering company studying the foundations of intelligent systems."
  },
  "/product": {
    title: "Systems / Vishn",
    description: "VIDH is a bounded workspace for investigating business operations, assessing supplied records and preparing reviewable work."
  },
  "/research": {
    title: "Research / Vishn",
    description: "Research at Vishn on representation, memory, reasoning, decision validity and reliable execution."
  },
  "/policy": {
    title: "Policy / Vishn",
    description: "The principles governing Vishn research, engineering, evidence, privacy, oversight and controlled execution."
  },
  "/company": {
    title: "Company / Vishn",
    description: "Vishn is an independent research and engineering company focused on the foundations of intelligent systems."
  },
  "/contact": {
    title: "Contact / Vishn",
    description: "Contact Vishn about research, reproducibility, engineering and evaluation."
  }
};

function escapeAttribute(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function onRequest(context) {
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  const pathname = new URL(context.request.url).pathname.replace(/\/$/, "") || "/";
  const metadata = pages[pathname] || { title: "Not found / Vishn", description: "The requested Vishn page could not be found." };
  let html = await response.text();
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeAttribute(metadata.title) + "</title>");
  const description = '<meta name="description" content="' + escapeAttribute(metadata.description) + '">';
  if (/<meta\s+name=["']description["'][^>]*>/i.test(html)) {
    html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, description);
  } else {
    html = html.replace("</head>", "  " + description + "\n</head>");
  }

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}
