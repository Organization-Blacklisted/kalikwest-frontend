// Vite plugin: tells the browser to open the connection to the API/CMS origin immediately,
// instead of waiting until the app's JavaScript has run and asked for the first request.
// (Measured: opening that HTTPS connection takes ~250 ms on a fast link, ~0.5 s on a slow phone.)
//
// The origin is taken from VITE_API_BASE_URL at build time, so it follows your environment
// settings and nothing is hard-coded. Two hints are needed because Chrome keeps separate
// connections for CORS requests (the API calls) and for plain <img> requests (CMS images),
// both of which live on this origin. If the variable is missing, nothing is injected.

export default function preconnectPlugin({ apiBaseUrl }) {
  let origin = null;
  try {
    origin = apiBaseUrl ? new URL(apiBaseUrl).origin : null;
  } catch {
    origin = null;
  }

  return {
    name: "kalikwest-preconnect",
    transformIndexHtml() {
      if (!origin) return undefined;
      return [
        { tag: "link", attrs: { rel: "preconnect", href: origin, crossorigin: true }, injectTo: "head-prepend" },
        { tag: "link", attrs: { rel: "preconnect", href: origin }, injectTo: "head-prepend" },
      ];
    },
  };
}
