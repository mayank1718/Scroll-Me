import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export async function getReel() {
  const response = await api.get("/api/reels/");
  return response.data;
}

