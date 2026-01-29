// src/hooks/useAuth.ts
import { useMutation } from "@tanstack/react-query";
import { loginApi, LoginPayload, signupApi, SignupPayload } from "@/api/auth.api";
import { authStorage } from "@/store/auth.storage";

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginPayload) => loginApi(data),
    onSuccess: (res) => {
      authStorage.setUserData(JSON.stringify(res.user));
      authStorage.setToken(res.token);
    },
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: (data: SignupPayload) => signupApi(data),
    onSuccess: (res) => {
      console.log("res", res);
      authStorage.setUserData(JSON.stringify(res.user));
      authStorage.setToken(res.token);
    },
  });
};
