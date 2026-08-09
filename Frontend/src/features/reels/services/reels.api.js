import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export async function getReel() {
  const response = await api.get("/api/reels/");
  return response.data;
}

export async function uploadReel(file, caption) {
  const formData = new FormData();
  formData.append("reels", file);
  formData.append("caption", caption);
  const response = await api.post("/api/reels", formData);
  return response.data;
}

export async function GetMyReel() {
  const response = await api.get("/api/reels/my/reel");
  return response.data;
}
