import { apiClient } from '../api/client';

export const getLiveKitToken = async (
  battleId: string
) => {
  const res = await apiClient.post(`/battle/${battleId}/join`);
  return res.data as {
    token: string;
    url: string;
  };
};
