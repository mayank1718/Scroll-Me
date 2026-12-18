import axios from "axios";

const api = axios.create({
  baseURL: "https://scroll-me-2.onrender.com/api",
  withCredentials: true,
});

export const getOtherUserData = async (userId) => {
  const response = await api.get(`/other-user/${userId}`);
  return response.data;
};
