// Everything about the enquiry form that is NOT served by the API, in one place.
// Consent text and card copy come from the API; the service choices are fixed by the design.

export const FIELD = {
  name: "full_name",
  phone: "phone_number",
  email: "email",
  service: "how_we_help", // the field name the backend expects
  budget: "budget",
  country: "country",
  message: "message",
  consent: "consent",
};

export const INITIAL_STATE = {
  [FIELD.name]: "",
  [FIELD.phone]: "",
  [FIELD.email]: "",
  [FIELD.service]: "",
  [FIELD.budget]: "",
  [FIELD.country]: "",
  [FIELD.message]: "",
  [FIELD.consent]: false,
};

// "What can we help you create?" (from the design)
export const SERVICE_OPTIONS = ["Social graphics", "Videos & reels", "Both"];

// fallbacks for the left-hand card if the API sends none
export const FOUNDER_CARD = {
  heading: "Your Vision.\nOur Creative Energy.",
  tagline: "Social graphics / Video / Brand storytelling",
};

export const DEFAULT_CONSENT_TEXT = "I agree to be contacted about my enquiry.";

export const MAX_LENGTH = { text: 255, phone: 30, message: 5000 };

// client-side checks for the two fields marked * in the design; the server validates the rest
export const validateEnquiry = (data) => {
  const errors = {};
  if (!data[FIELD.service]) errors[FIELD.service] = "Please select how we can help you.";
  if (!data[FIELD.consent]) errors[FIELD.consent] = "Please agree to be contacted so we can reply.";
  return errors;
};

export const buildEnquiryPayload = (data) => ({ ...data });
