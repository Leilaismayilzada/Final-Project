import axios from 'axios';

export const Http = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});

export const getApi = async <T = any>(
  url: string,
  params?: any,
): Promise<T> => {
  try {
    const response = await Http.get(url, { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

export const createApiData = async (url: string, payload: any) => {
  try {
    const isFormData = payload instanceof FormData;

    const response = await Http.post(url, payload, {
      headers: isFormData
        ? { 'Content-Type': 'multipart/form-data' }
        : { 'Content-Type': 'application/json' },
    });

    return response.data;
  } catch (error) {
    console.error('Create API error:', error);
    throw error;
  }
};

export const deleteApi = async (url: string, id: string) => {
  try {
    const response = await Http.delete(`${url}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting data:', error);
    throw error;
  }
};

export const editApuDataById = async (
  url: string,
  id: string,
  payload: any,
) => {
  try {
    const res = await Http.put(`${url}/${id}`, payload);
    return res.data;
  } catch (error) {
    console.error('Error editing data:', error);
    throw error;
  }
};

export const handleLoginApi = async (url: string, payload: any) => {
  const res = await Http.post(url, payload);
  return res.data;
};

export const handleRegisterApi = async (url: string, payload: any) => {
  const res = await Http.post(url, payload);
  return res.data;
};

export const HandleLogoutApi = async (url: string, payload: any) => {
  try {
    const res = await Http.post(url, payload);
    return res.data;
  } catch (error) {
    console.error('Logout API error:', error);
    throw error;
  }
};

export const addToCartApi = async (data: {
  userId: string;
  productId: string;
  variantId: string;
  quantity: number;
}) => {
  const res = await Http.post('/cart/add', data);
  return res.data;
};

export const updateCartItem = async (itemId: string, quantity: number) => {
  const res = await Http.put(`/cart/${itemId}`, { quantity });
  return res.data;
};

export const removeCartItem = async (itemId: string) => {
  const res = await Http.delete(`/cart/remove/${itemId}`);
  return res.data;
};

export const validateCouponApi = async (code: string) => {
  const res = await Http.post('/coupon/validate', { code });
  return res.data;
};
export const getProfileApi = async () => {
  const res = await Http.get('/api/auth/me');
  return res.data;
};

export const updateProfileApi = async (id: string, payload: FormData) => {
  console.log('🚀 Update API called with ID:', id);
  const response = await Http.patch(`/api/auth/update-profile/${id}`, payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const getWishlistByUserId = async (userId: string) => {
  const res = await fetch(`http://localhost:3000/wishlist/${userId}`);
  if (!res.ok) throw new Error('Wishlist alınmadı');
  return res.json();
};

export const addToWishlistApi = async (
  userId: string,
  productId: string,
  variantId?: string,
) => {
  const res = await fetch('http://localhost:3000/wishlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, productId, variantId }),
  });

  if (!res.ok) throw new Error('Wishlist-ə əlavə olunmadı');
  return res.json();
};

export const removeFromWishlistApi = async ({
  userId,
  productId,
  variantId,
}: {
  userId: string;
  productId: string;
  variantId?: string;
}) => {
  const res = await fetch('http://localhost:3000/wishlist', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, productId, variantId }),
  });
  if (!res.ok) throw new Error('Wishlist-dən silinmədi');
  return res.json();
};
