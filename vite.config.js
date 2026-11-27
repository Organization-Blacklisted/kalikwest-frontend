import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import seoPlugin from "./plugins/seoPlugin.js";
import preconnectPlugin from "./plugins/preconnectPlugin.js";
import { DEFAULT_SITE_URL } from "./src/seo/siteMeta.js";

export default defineConfig(({ mode }) => {
  // Public site URL used for canonical links, social previews and the sitemap.
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = env.VITE_SITE_URL || DEFAULT_SITE_URL;

  return {
  plugins: [react(), seoPlugin({ siteUrl }), preconnectPlugin({ apiBaseUrl: env.VITE_API_BASE_URL })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 still uses Sass @import (not @use); hide the Sass
        // deprecation noise it (and our bootstrap.scss) causes until Bootstrap 6.
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions"],
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Stable vendor chunks for long-term caching. (The previous object form produced an
        // empty "vendor" chunk and put react-dom inside "router".) Libraries that are only
        // used on some pages (gsap, swiper, dompurify) are deliberately NOT listed here, so
        // they stay in their own lazy chunks.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "vendor";
          if (/node_modules[\\/]react-router/.test(id)) return "router";
          if (/node_modules[\\/]@tanstack[\\/]/.test(id)) return "query";
          if (/node_modules[\\/](react-bootstrap|@restart|react-transition-group|dom-helpers|uncontrollable|classnames)[\\/]/.test(id)) return "ui";
          return undefined;
        },
      },
    },
  },
  };
});
