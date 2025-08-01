import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS_AUTH } from '@/http/queryKeys';
import { Http } from '@/http/api';

export const useAuthProfile = () => {
  return useQuery({
    queryKey: [QUERY_KEYS_AUTH.profile],
    queryFn: async () => {
      const { data } = await Http.get('/api/auth/me');
      return data.data;
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData) => {
      const { data } = await Http.put('/api/auth/me', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS_AUTH.profile] });
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      const { data } = await Http.post('/api/auth/logout');
      return data;
    },
  });
};
