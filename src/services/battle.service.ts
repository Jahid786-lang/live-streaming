import { apiClient } from '../api/client';

export const createBattle = async () => {
  const res = await apiClient.post('/battle/create');
  return res.data;
};

export const getBattle = async (battleId: string) => {
  const res = await apiClient.get(`/battle/${battleId}`);
  return res.data;
};
