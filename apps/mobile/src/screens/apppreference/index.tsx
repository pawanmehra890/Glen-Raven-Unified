import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import AppPreferenceView from './AppPreferenceView';

export default function AppPreferenceController() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [lowDataMode, setLowDataMode] = useState(false);
  const [syncOverWifi, setSyncOverWifi] = useState(true);

  const handleBack = () => {
    router.replace('/profile');
  };

  const handleClearCache = useCallback(() => {
    // TODO: Implement clear cache
  }, []);

  const handleLanguagePress = useCallback(() => {
    // TODO: Navigate to language selection screen
  }, []);

  const handlePrivacyPolicyPress = useCallback(() => {
    // TODO: Navigate to privacy policy screen
  }, []);

  return (
    <AppPreferenceView
      onBack={handleBack}
      notifications={notifications}
      onNotificationsChange={setNotifications}
      lowDataMode={lowDataMode}
      onLowDataModeChange={setLowDataMode}
      syncOverWifi={syncOverWifi}
      onSyncOverWifiChange={setSyncOverWifi}
      onClearCache={handleClearCache}
      onLanguagePress={handleLanguagePress}
      onPrivacyPolicyPress={handlePrivacyPolicyPress}
    />
  );
}
