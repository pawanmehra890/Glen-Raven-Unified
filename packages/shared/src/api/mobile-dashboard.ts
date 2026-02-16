import { API_ENDPOINTS } from '../constants';
import { apiTokenforapplicationClient } from './axios.config';
import type { PromoBanner } from '../types/dashboard';
const PROMO_BANNERS_ENDPOINT = API_ENDPOINTS.DASHBOARD.GET_PROMO_BANNERS;

/**
 * Fetches promo banners for the home screen (carousel + grid sections).
 * GET /mobile/homescreen/promobanners
 * When wcToken is provided (e.g. after mobile login), it is used only for this request.
 */
/** Header name for WCToken (backend may reject Authorization: Bearer for this token) */

export const getPromoBanners = async (payload: {}): Promise<PromoBanner> => {
  try {
    const requestURL = `${apiTokenforapplicationClient.defaults.baseURL}${PROMO_BANNERS_ENDPOINT}`;
    const { data } = await apiTokenforapplicationClient.post<PromoBanner>(
      PROMO_BANNERS_ENDPOINT,
      payload
    );
    return data;
  } catch (err) {
    throw err;
  }
};
