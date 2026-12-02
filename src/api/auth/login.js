import { api } from "../axios";

export const loginUser = async (userData) => {
  const payload = {
    email: userData.email?.trim().toLowerCase(),
    password: userData.password,
    remember: Boolean(userData.remember),
  };

  const response = await api.post("/auth/login", payload);
  return response.data;
};