import api from "./axios";

// GET: every section of the Creative Work landing page in one response
export const getCreativeWork = ({ signal } = {}) => {
  return api.get("/creative-work", { signal });
};

// POST: the page's enquiry form
export const submitCreativeEnquiry = (data) => {
  return api.post("/creative-work/enquiry", data);
};
