import { API_ENDPOINTS } from '../constants';
import type { AddToCartPayload, AddToCartResponse } from '../types/cart';
import { apiTokenforapplicationClient } from './axios.config';

export const addToCart = async (
  payload: AddToCartPayload
): Promise<AddToCartResponse> => {
  try {
    const { data } = await apiTokenforapplicationClient.post<AddToCartResponse>(
      API_ENDPOINTS.CART.ADD_TO_CART,
      payload
    );
    return data;
  } catch (error: any) {
    throw error;
  }
};
