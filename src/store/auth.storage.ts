import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV();

export const authStorage = {
  setUserData: (user: any) => storage.set("user", user),
  setToken: (token: string) => storage.set("access_token", token),
  getToken: () => storage.getString("access_token"),
  clear: () => storage.remove("access_token"),
};
