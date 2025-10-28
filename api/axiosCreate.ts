import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(req => {
  console.log('AXIOS REQUEST:', req.method, req.url, req.headers, req.data);
  return req;
});