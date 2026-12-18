import axios from "axios";

const api = axios.create({
  baseURL: "https://scroll-me-2.onrender.com",
  withCredentials: true,
});

export async function getReel() {
  const response = await api.get("/api/reels/get-feed");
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
  const response = await api.get("/api/reels/myReel");
  return response.data;
}

export async function likeReel({ reelId }) {
  const response = await api.post("/api/reels/like/" + reelId);
  return response.data;
}

export async function unlikeReel({ reelId }) {
  const response = await api.delete("/api/reels/unlike/" + reelId);
  return response.data;
}

export async function sendComment({ reelId, text }) {
  console.log(text)
  const response = await api.post("/api/comments/" + reelId,  {text});
  console.log(response.data)
  return response.data;
}

export async function getComment({ reelId }) {
  const response = await api.get("/api/comments/" + reelId);
  return response.data;
}
