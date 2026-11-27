// Vite plugin: per-page SEO for a client-rendered SPA.
//
// 1. Injects the SEO <head> tags (from src/seo/siteMeta.js) into index.html - dev and build.
// 2. After `vite build`, writes one static HTML file per route
//    (dist/about/index.html, ...) with that page's own title, description, canonical and
//    social-preview tags already in the HTML, so crawlers that don't run JavaScript
//    (Facebook, LinkedIn, X, Slack, ...) still see the right metadata.
//    The files are copies of index.html: the same scripts mount the same React app.
// 3. Writes dist/sitemap.xml and dist/robots.txt for the configured site URL.
//
// If a host doesn't serve the per-route files, the existing SPA rewrite (vercel.json)
// serves index.html instead - i.e. exactly the previous behaviour.

import fs from "node:fs";
import path from "node:path";
import { PAGES, absoluteUrl } from "../src/seo/siteMeta.js";
import { buildHeadBlock, escapeHtml } from "../src/seo/headTags.js";

const START = "<!-- seo:start -->";
const END = "<!-- seo:end -->";
const PLACEHOLDER = "<!--seo-meta-->";

export default function seoPlugin({ siteUrl }) {
  const site = siteUrl.replace(/\/+$/, "");
  let isBuild = false;
  let outDir = "";

  const applyMeta = (html, route) => {
    const meta = PAGES[route];
    const block = `${START}\n${buildHeadBlock(meta, route, site)}\n    ${END}`;
    let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
    const s = out.indexOf(START);
    const e = out.indexOf(END);
    if (s !== -1 && e !== -1) return out.slice(0, s) + block + out.slice(e + END.length);
    return out.replace(PLACEHOLDER, block);
  };

  return {
    name: "kalikwest-seo",

    configResolved(config) {
      isBuild = config.command === "build";
      outDir = path.resolve(config.root, config.build.outDir);
    },

    transformIndexHtml(html) {
      return applyMeta(html, "/");
    },

    closeBundle() {
      if (!isBuild) return;
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const indexHtml = fs.readFileSync(indexPath, "utf8");

      for (const route of Object.keys(PAGES)) {
        if (route === "/") continue;
        const dir = path.join(outDir, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), applyMeta(indexHtml, route));
      }

      const today = new Date().toISOString().slice(0, 10);
      const urls = Object.entries(PAGES)
        .filter(([, m]) => !m.noindex) // hidden pages stay out of the sitemap
        .map(
          ([route, m]) =>
            `  <url>\n    <loc>${escapeHtml(absoluteUrl(site, route))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${m.changefreq}</changefreq>\n    <priority>${m.priority}</priority>\n  </url>`
        )
        .join("\n");
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
      fs.writeFileSync(path.join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
    },
  };
}
