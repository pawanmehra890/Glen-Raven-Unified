import { API_ENDPOINTS } from '../constants';
import type {
  TermsAndConditionsResponse,
  CustomerCareDetailsResponse,
  // PrivacyPoliciesResponse,
} from '../types/profile';

import { apiTokenforapplicationClient } from './axios.config';

export const getTermsAndConditions = async (
  payload: {} = {}
): Promise<TermsAndConditionsResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<TermsAndConditionsResponse>(
        API_ENDPOINTS.PROFILE.TERMS_AND_CONDITIONS,
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};

export const getCustomerCareDetails = async (
  payload: {} = {}
): Promise<CustomerCareDetailsResponse> => {
  try {
    const { data } =
      await apiTokenforapplicationClient.post<CustomerCareDetailsResponse>(
        API_ENDPOINTS.PROFILE.CUSTOMER_CARE_DETAILS,
        payload
      );
    return data;
  } catch (error: any) {
    throw error;
  }
};

// export const getPrivacyPolicies = async (
//   payload: {} = {}
// ): Promise<PrivacyPoliciesResponse> => {
//   try {
//     const { data } = await apiTokenforapplicationClient.post<PrivacyPoliciesResponse>(
//       API_ENDPOINTS.PROFILE.PRIVACY_POLICIES,
//       payload
//     );
//     return data;
//   } catch (error: any) {
//     throw error;
//   }
// };
