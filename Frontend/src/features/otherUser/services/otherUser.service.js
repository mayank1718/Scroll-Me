import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

export const getOtherUserData = async (userId) => {
  const response = await api.get(`/other-user/${userId}`);
  return response.data;
};
