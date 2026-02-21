import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';
import type {
  User,
  LoginResponse,
  EnvTokenResponse,
  MobileLoginResponse,
} from '../types';

/** No-op storage for environments without localStorage (e.g. React Native) */
const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

/** Use localStorage on web; noop on React Native (avoids "storage unavailable" warnings) */
const getAuthStorage = () =>
  typeof localStorage !== 'undefined' ? localStorage : noopStorage;

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isGuest: boolean;

  // Environment token data (access token is at envTokenData.access_token)
  envTokenData: EnvTokenResponse | null;

  // Mobile session (in-memory; persisted only when Remember Me via storageService in app)
  mobileAuthResponse: MobileLoginResponse | null;

  // Set when API returns 401/403 so the app can clear storage and redirect to login
  sessionInvalid: boolean;
  /** User token from BFF login (sent in subsequent API calls with env token) */
  userToken: string | null;
  /** Login ID from BFF (sent in subsequent API calls) */
  loginId: string | null;

  // Actions
  setAuth: (data: LoginResponse) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;
  setGuest: (isGuest: boolean) => void;
  setEnvToken: (data: EnvTokenResponse) => void;
  clearEnvToken: () => void;
  setMobileAuth: (response: MobileLoginResponse | null) => void;
  clearMobileAuth: () => void;
  setSessionInvalid: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isGuest: false,
        envTokenData: null,
        mobileAuthResponse: null,
        sessionInvalid: false,
        userToken: null,
        loginId: null,

        setAuth: (data: LoginResponse) => {
          set({
            user: data.user,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            isAuthenticated: true,
            userToken: data.userToken ?? null,
            loginId: data.loginId ?? null,
          });
        },

        clearAuth: () => {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            mobileAuthResponse: null,
            userToken: null,
            loginId: null,
          });
        },

        updateUser: (userData: Partial<User>) => {
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: { ...currentUser, ...userData },
            });
          }
        },

        setGuest: (isGuest: boolean) => {
          set({ isGuest });
        },

        setEnvToken: (data: EnvTokenResponse) => {
          set({
            envTokenData: data,
          });
        },

        clearEnvToken: () => {
          set({
            envTokenData: null,
          });
        },

        setMobileAuth: (response: MobileLoginResponse | null) => {
          set({ mobileAuthResponse: response });
        },

        clearMobileAuth: () => {
          set({ mobileAuthResponse: null });
        },

        setSessionInvalid: (value: boolean) => {
          set({ sessionInvalid: value });
        },
      }),
      {
        name: 'auth-storage',
        storage: createJSONStorage(getAuthStorage),
        partialize: state => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
          envTokenData: state.envTokenData,
          userToken: state.userToken,
          loginId: state.loginId,
        }),
      }
    ),
    { name: 'AuthStore' }
  )
);
