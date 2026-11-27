// Shapes the /creative-work API response into what the landing-page components need.
// Every field is defaulted, so a missing/empty section never crashes the page.

const text = (value) => (typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "");

const byOrder = (items) =>
  Array.isArray(items) ? [...items].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)) : [];

const mapItem = (item) => ({
  id: item.id,
  title: text(item.title),
  client: text(item.client_name),
  category: text(item.category),
  description: text(item.description),
  image: item.image || "",
  // uploaded file first, external URL as a fallback
  video: item.video || item.video_url || "",
});

const mapSection = (section = {}) => ({
  badge: text(section.badge),
  title: text(section.title),
  subtitle: text(section.subtitle),
  description: text(section.description),
  buttonText: text(section.button_text),
  buttonLink: section.button_link || "",
  footerText: text(section.footer_text),
  linkText: text(section.link_text),
  linkUrl: section.link_url || "",
  image: section.image || "",
  items: byOrder(section.items).map(mapItem),
});

export const mapCreativeWork = (data) => {
  if (!data) return null;

  const partners = mapSection(data.partners);

  return {
    hero: mapSection(data.hero),
    partners: {
      title: partners.title,
      logos: byOrder(data.partners?.items)
        .filter((item) => item.company_logo)
        .map((item) => ({ id: item.id, src: item.company_logo })),
    },
    socialGraphics: mapSection(data.social_graphics),
    videoReels: mapSection(data.video_reels),
    process: mapSection(data.process),
    enquiry: {
      ...mapSection(data.enquiry),
      cardTitle: text(data.enquiry?.card_title),
      cardSubtitle: text(data.enquiry?.card_subtitle),
      consentText: text(data.enquiry?.consent_text),
    },
    closing: mapSection(data.closing),
  };
};
