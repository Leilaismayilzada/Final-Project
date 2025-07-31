import { useQuery, useMutation } from '@tanstack/react-query';
import { updateProfileApi, getProfileApi } from '@/http/api';
import { QUERY_KEYS_AUTH } from '../http/queryKeys';

// ✅ İstifadəçi məlumatlarını çəkmək üçün hook
export const useAuthProfile = () => {
  return useQuery({
    queryKey: [QUERY_KEYS_AUTH.ME],
    queryFn: getProfileApi,
  });
};

// ✅ Profil yeniləmək üçün hook
export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: (formData: FormData) => updateProfileApi(formData),
  });
};
