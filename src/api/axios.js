import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000, // fail instead of leaving the UI loading forever
  headers: {
    "Content-Type": "application/json",
        Accept: "application/json",
  },
});

export default api;
