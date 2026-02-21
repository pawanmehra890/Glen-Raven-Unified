// packages/shared/src/api/product.ts

import { API_ENDPOINTS } from '../constants';
import type {
  ProductRecommendationsRequest,
  ProductRecommendationsResponse,
  ShippingAddressPayload,
  ShippingAddressResponse,
  PickUpAvailablePayload,
  PickUpAvailableResponse,
  DeliveryEstimatePayload,
  DeliveryEstimateResponse,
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

export const fetchShippingAddress = async (
  payload: ShippingAddressPayload = {}
): Promise<ShippingAddressResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<ShippingAddressResponse>(
        '/mobile/ShippingAddress',
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};

export const fetchPickUpAvailable = async (
  payload: PickUpAvailablePayload
): Promise<PickUpAvailableResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<PickUpAvailableResponse>(
        API_ENDPOINTS.PRODUCT.PICKUP_AVAILABLE,
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};

export const fetchDeliveryEstimate = async (
  payload: DeliveryEstimatePayload
): Promise<DeliveryEstimateResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<DeliveryEstimateResponse>(
        API_ENDPOINTS.PRODUCT.DELIVERY_ESTIMATE,
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};
