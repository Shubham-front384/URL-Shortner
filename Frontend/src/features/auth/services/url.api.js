import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/url",
  withCredentials: true,
});

export async function createShortUrl(data) {
  return api.post("/", data);
}

export async function getUrlById(id) {
  return api.get(`/${id}`);
}

export async function getAnalytics(id) {
  return api.get(`/analytics/${id}`);
}
