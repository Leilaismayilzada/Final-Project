// api.ts
import axios from 'axios';

const Http = axios.create({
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
    const response = await Http.post(url, payload);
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
