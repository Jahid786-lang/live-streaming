import { apiClient } from "./client";

export interface LoginPayload {
  loginId: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}
export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}
export const loginApi = async (payload: LoginPayload): Promise<LoginResponse> => {
  const { data } = await apiClient.post("/auth/login", payload);
  return data;
};

export const signupApi = async (payload: SignupPayload): Promise<LoginResponse> => {
  const { data } = await apiClient.post("/auth/register", payload);
  return data;
}
export const logoutApi = async () => {
  const { data } = await apiClient.post("/auth/logout");
  return data;
};


