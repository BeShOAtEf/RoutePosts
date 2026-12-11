import axios from "axios";

export const BASE_URL = "https://route-posts.routemisr.com";

const api = axios.create({ baseURL: BASE_URL });

// Attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error) {
  const data = error?.response?.data;
  if (Array.isArray(data?.errors) && data.errors.length) {
    return data.errors.map((e) => e.message || e).join(" - ");
  }
  return data?.message || data?.error || error?.message || "Something went wrong";
}

export default api;
