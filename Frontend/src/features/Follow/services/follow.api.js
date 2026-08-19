import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export async function getFollowData() {
  const response = await api.get("/api/follow");
  return response.data;
}

export async function followUser(userId) {
  const response = await api.post(`/api/follow/${userId}`);
  return response.data;
}

export async function unfollowUser(userId) {
  const response = await api.delete(`/api/unfollow/${userId}`);
  return response.data;
}
