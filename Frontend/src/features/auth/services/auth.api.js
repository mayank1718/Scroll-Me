import axios from "axios";

const api = axios.create({
  baseURL: "https://scroll-me-2.onrender.com",
  withCredentials: true,
});

export async function register({ username, email, password }) {
  const response = await api.post("/api/auth/register", {
    email,
    password,
    username,
  });
  return response.data;
}

export async function login({ username, password }) {
  const response = await api.post("/api/auth/login", {
    password,
    username,
  });
  return response.data;
}

export async function getMe() {
  const response = await api.get("/api/auth/get-me");
  return response.data;
}

export async function logout() {
  const response = await api.get("/api/auth/logout");
  return response.data;
}
