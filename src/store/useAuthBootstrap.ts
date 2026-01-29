import { authStorage } from "@/store/auth.storage";

export const bootstrapAuth = () => {
  const token = authStorage.getToken();
  console.log("token", token);
  return !!token;
};
