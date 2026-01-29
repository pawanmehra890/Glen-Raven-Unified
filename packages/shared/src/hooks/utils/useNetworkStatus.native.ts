/**
 * React Native / Mobile implementation of useNetworkStatus
 * Uses @react-native-community/netinfo
 */
import { useNetInfo } from '@react-native-community/netinfo';

export const useNetworkStatus = () => {
  const netInfo = useNetInfo();
  return netInfo.isConnected !== false;
};
