// Builds the <head> SEO tags as an HTML string (build-time use, Node-safe, no DOM).
import { SITE_NAME, OG_IMAGE_PATH, OG_IMAGE_SIZE, absoluteUrl } from "./siteMeta.js";

export const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export const buildHeadBlock = (meta, path, siteUrl) => {
  const url = absoluteUrl(siteUrl, path);
  const image = absoluteUrl(siteUrl, OG_IMAGE_PATH);
  const t = escapeHtml(meta.title);
  const d = escapeHtml(meta.description);

  // Hidden pages (noindex): no canonical / og:url, and a robots meta - mirrors src/seo/useSeo.js
  const tags = [
    `<meta name="description" content="${d}" />`,
    ...(meta.noindex
      ? [`<meta name="robots" content="noindex, follow" />`]
      : [`<link rel="canonical" href="${escapeHtml(url)}" />`]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    ...(meta.noindex ? [] : [`<meta property="og:url" content="${escapeHtml(url)}" />`]),
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_SIZE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_SIZE.height}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ];

  if (meta.organizationSchema) {
    const schema = { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: absoluteUrl(siteUrl, "/") };
    // "<" is escaped so the JSON can never close the <script> tag early
    tags.push(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`);
  }

  return tags.map((tag) => `    ${tag}`).join("\n");
};
