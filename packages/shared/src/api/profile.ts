import { API_ENDPOINTS } from '../constants';
import type {
  TermsAndConditionsResponse,
  CustomerCareDetailsResponse,
} from '../types/profile';
import { apiClient } from './index';

export const getTermsAndConditions =
  async (): Promise<TermsAndConditionsResponse> => {
    try {
      const { data } = await apiClient.get<TermsAndConditionsResponse>(
        API_ENDPOINTS.PROFILE.TERMS_AND_CONDITIONS,
        { skipAuth: true } as any
      );
      return data;
    } catch (error: any) {
      const responseData = error.response?.data;
      const msg =
        typeof responseData === 'object'
          ? responseData?.message ??
            responseData?.error ??
            JSON.stringify(responseData)
          : String(responseData ?? '');

      throw new Error(
        msg || error.message || 'Failed to fetch Terms & Conditions'
      );
    }
  };

export const getCustomerCareDetails =
  async (): Promise<CustomerCareDetailsResponse> => {
    try {
      const { data } = await apiClient.get<CustomerCareDetailsResponse>(
        API_ENDPOINTS.PROFILE.CUSTOMER_CARE_DETAILS,
        { skipAuth: true } as any
      );
      return data;
    } catch (error: any) {
      const responseData = error.response?.data;
      const msg =
        typeof responseData === 'object'
          ? responseData?.message ??
            responseData?.error ??
            JSON.stringify(responseData)
          : String(responseData ?? '');

      throw new Error(
        msg || error.message || 'Failed to fetch Customer Care details'
      );
    }
  };
