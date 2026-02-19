// packages/shared/src/api/product.ts

import { API_ENDPOINTS } from '../constants';
import type {
  ProductRecommendationsRequest,
  ProductRecommendationsResponse,
} from '../types/product';

import { apiTokenforapplicationClient } from './axios.config';

export const getProductRecommendations = async (
  payload: ProductRecommendationsRequest = {}
): Promise<ProductRecommendationsResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<ProductRecommendationsResponse>(
        API_ENDPOINTS.PRODUCT.PRODUCT_RECOMMENDATION,
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};



import type { ShippingAddressPayload, ShippingAddressResponse } from '../types/product';


export const fetchShippingAddress = async (
  payload: ShippingAddressPayload = {}
): Promise<ShippingAddressResponse> => {
  try {
    const { data } = await apiTokenforapplicationClient.post<ShippingAddressResponse>(
      '/mobile/ShippingAddress',
      payload
    );
    return data;
  } catch (error: any) {
    throw error;
  }
};
