import { API_CONFIG, API_ENDPOINTS } from '../constants';
import { apiClient, apiTokenClient, apiTokenforapplicationClient } from './axios.config';
import type { ApiResponse } from '../types';
import type { PromoBanner } from '../types/dashboard';
import { useAuthStore } from '../stores/auth.store';
const PROMO_BANNERS_ENDPOINT = API_ENDPOINTS.DASHBOARD.GET_PROMO_BANNERS;

/**
 * Fetches promo banners for the home screen (carousel + grid sections).
 * GET /mobile/homescreen/promobanners
 * When wcToken is provided (e.g. after mobile login), it is used only for this request.
 */
/** Header name for WCToken (backend may reject Authorization: Bearer for this token) */


export const getPromoBanners = async (payload:{}): Promise<PromoBanner> => {
  try {
    const requestURL = `${apiTokenforapplicationClient.defaults.baseURL}${PROMO_BANNERS_ENDPOINT}`;
    console.log('[getPromoBanners] API URL:', requestURL);
    console.log('[getPromoBanners] Payload:', payload);

    const {data} = await apiTokenforapplicationClient.post<PromoBanner>(PROMO_BANNERS_ENDPOINT,payload);

    console.log('[getPromoBanners] Data:', data);
    return data;
  } catch (err) {
    console.warn('[getPromoBanners] Error:', err);
    throw err;
  }
}
