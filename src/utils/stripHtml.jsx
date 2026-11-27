// utils/stripHtml.js
export const stripHtml = (html) =>
  String(html ?? "").replace(/<\/?[^>]+(>|$)/g, "").trim();
