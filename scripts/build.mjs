import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { build } from "vite";

const { values } = parseArgs({
  options: { mode: { type: "string" }, base: { type: "string" } },
});
const { mode, base } = values;
const verification = process.env.NAVER_SITE_VERIFICATION?.trim();
if (verification && !/^[a-zA-Z0-9_-]+$/.test(verification)) {
  throw new Error("NAVER_SITE_VERIFICATION must contain the content value from Naver's meta tag.");
}

const outDir = "dist";
const renderDir = "node_modules/.vite/kaive-prerender";
await build({ mode, base, build: { outDir } });
await build({
  mode,
  base,
  build: {
    ssr: "src/prerender.tsx",
    outDir: renderDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { pagePaths, canonicalUrl, renderPage } = await import(
  pathToFileURL(resolve(renderDir, "prerender.js")).href
);
const template = await readFile(join(outDir, "index.html"), "utf8");

for (const path of pagePaths) {
  const rendered = await renderPage(path);
  const head = rendered.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  const body = rendered.match(/<body>([\s\S]*?)<\/body>/)?.[1];
  if (
    !head?.includes("<title>") ||
    !head.includes('name="description"') ||
    !head.includes(`rel="canonical" href="${canonicalUrl(path)}"`) ||
    !body?.includes("<h1")
  ) {
    throw new Error(`Missing metadata or content in prerendered page: ${path}`);
  }

  const prerenderedHead = head.replace(/<(title|meta|link)(?=[\s>])/g, "<$1 data-prerendered-head");
  const naverTag = path === "/" && verification
    ? `<meta name="naver-site-verification" content="${verification}">`
    : "";
  const html = template
    .replace("</head>", () => `${prerenderedHead}${naverTag}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

  const directory = join(outDir, path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), html);
}

const urls = pagePaths.map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`).join("\n");
await writeFile(join(outDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`Prerendered ${pagePaths.length} pages and wrote sitemap.xml.`);
