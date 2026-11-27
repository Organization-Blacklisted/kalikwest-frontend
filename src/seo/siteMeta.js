// Single source of truth for per-page SEO metadata.
// Used by BOTH the build-time plugin (plugins/seoPlugin.js, runs in Node) and the
// runtime hook (src/seo/useSeo.js, runs in the browser) - keep this file free of
// browser-only or Vite-only APIs.

export const DEFAULT_SITE_URL = "https://kalikwest.agency";
export const SITE_NAME = "Kalikwest";
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

// Keep titles ~60 chars and descriptions ~155 chars so search results don't truncate them.
export const PAGES = {
  "/": {
    title: "Kalikwest | Digital Marketing Agency Built Around Growth",
    description:
      "Kalikwest is a USA-based digital marketing agency delivering global impact through branding, web development, UI/UX, SEO, paid ads and social media.",
    changefreq: "weekly",
    priority: "1.0",
    organizationSchema: true,
  },
  "/services": {
    title: "Services | Branding, Web, SEO, Ads & More | Kalikwest",
    description:
      "Branding, development, UI/UX, SEO, paid ads, social media, PR & print, e-commerce and more: a complete digital service suite for modern brands.",
    changefreq: "monthly",
    priority: "0.9",
  },
  "/portfolio": {
    title: "Our Work | Featured Projects | Kalikwest",
    description:
      "Explore selected branding, web and digital campaign projects delivered by Kalikwest for brands across industries.",
    changefreq: "monthly",
    priority: "0.8",
  },
  "/about": {
    title: "About Kalikwest | Building Brands, Shaping Tomorrow",
    description:
      "Meet Kalikwest, a USA-based agency building brands and shaping tomorrow through creative, strategy and digital execution.",
    changefreq: "monthly",
    priority: "0.7",
  },
  "/contact-us": {
    title: "Contact Kalikwest | Let's Talk About Your Brand",
    description:
      "Share a few details about your business and goals. Kalikwest will review it and get back to you with clear next steps.",
    changefreq: "yearly",
    priority: "0.8",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Kalikwest",
    description: "How Kalikwest collects, uses and protects your personal information.",
    changefreq: "yearly",
    priority: "0.3",
  },
  "/terms-conditions": {
    title: "Terms & Conditions | Kalikwest",
    description: "The terms and conditions for using the Kalikwest website and services.",
    changefreq: "yearly",
    priority: "0.3",
  },
  // Landing page awaiting client review: reachable by URL only (not linked from the
  // header/footer, kept out of search results and the sitemap). Remove `noindex` when approved.
  "/creative-work": {
    title: "Our Creative Work | Social Graphics & Video Reels | Kalikwest",
    description:
      "From striking social graphics to stories in motion, explore the creative behind the brands.",
    noindex: true,
    changefreq: "monthly",
    priority: "0.6",
  },
};

// Used for any URL that is not a real page (the in-app 404 screen).
export const NOT_FOUND_META = {
  title: "Page Not Found | Kalikwest",
  description: "The page you are looking for could not be found.",
  noindex: true,
};

/** "/about/" -> "/about", "" -> "/" */
export const normalisePath = (pathname = "/") => {
  const p = pathname.split("?")[0].split("#")[0] || "/";
  return p.length > 1 ? p.replace(/\/+$/, "") || "/" : p;
};

export const getPageMeta = (pathname) => PAGES[normalisePath(pathname)] ?? NOT_FOUND_META;

export const absoluteUrl = (siteUrl, path) =>
  siteUrl.replace(/\/+$/, "") + (path === "/" ? "/" : path);
