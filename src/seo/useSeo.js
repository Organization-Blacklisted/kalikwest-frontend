import { useEffect } from "react";
import { getPageMeta, normalisePath, absoluteUrl, DEFAULT_SITE_URL } from "./siteMeta";

const SITE_URL = import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL;

const upsert = (tag, attr, key, value, valueAttr) => {
  let el = document.head.querySelector(`${tag}[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
};

const remove = (tag, attr, key) => document.head.querySelector(`${tag}[${attr}="${key}"]`)?.remove();

/**
 * Keeps <title> and the SEO <meta>/<link> tags in sync with the current route during
 * in-app navigation. (The first page load already has the right tags in the HTML,
 * written at build time by plugins/seoPlugin.js.)
 */
const useSeo = (pathname) => {
  useEffect(() => {
    const meta = getPageMeta(pathname);
    const url = absoluteUrl(SITE_URL, normalisePath(pathname));

    document.title = meta.title;
    upsert("meta", "name", "description", meta.description, "content");
    upsert("meta", "property", "og:title", meta.title, "content");
    upsert("meta", "property", "og:description", meta.description, "content");
    upsert("meta", "name", "twitter:title", meta.title, "content");
    upsert("meta", "name", "twitter:description", meta.description, "content");

    if (meta.noindex) {
      // unknown URL (the in-app 404 screen): keep it out of search results
      upsert("meta", "name", "robots", "noindex, follow", "content");
      remove("link", "rel", "canonical");
      remove("meta", "property", "og:url");
    } else {
      remove("meta", "name", "robots");
      upsert("link", "rel", "canonical", url, "href");
      upsert("meta", "property", "og:url", url, "content");
    }
  }, [pathname]);
};

export default useSeo;
