import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Header } from '@/src/components/ui/Header';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

interface Props {
  onBack: () => void;
  notifications: boolean;
  onNotificationsChange: (value: boolean) => void;
  lowDataMode: boolean;
  onLowDataModeChange: (value: boolean) => void;
  syncOverWifi: boolean;
  onSyncOverWifiChange: (value: boolean) => void;
  onClearCache: () => void;
  onLanguagePress: () => void;
  onPrivacyPolicyPress: () => void;
}

export default function AppPreferenceView({
  onBack,
  notifications,
  onNotificationsChange,
  lowDataMode,
  onLowDataModeChange,
  syncOverWifi,
  onSyncOverWifiChange,
  onClearCache,
  onLanguagePress,
  onPrivacyPolicyPress,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const switchTrack = {
    false: colors['app-switch-track-off'] ?? '#E2E4E8',
    true: colors['app-switch-track-on'] ?? colors['app-button-primary-dark'] ?? '#001A4D',
  };
  const switchThumbColor = '#FFFFFF';

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="App Preference" onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Text style={dynamicStyles.sectionHeading}>GENERAL PREFERENCES</Text>
        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.row}>
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="bell" size={20} color="#111318" />
            </View>
            <Text style={dynamicStyles.rowLabel}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={onNotificationsChange}
              thumbColor={switchThumbColor}
              trackColor={switchTrack}
              ios_backgroundColor={switchTrack.false}
            />
          </View>
          <Pressable
            onPress={onLanguagePress}
            style={({ pressed }) => [
              dynamicStyles.row,
              dynamicStyles.rowPressable,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="globe" size={20} color="#111318" />
            </View>
            <View style={dynamicStyles.rowTextWrap}>
              <Text style={dynamicStyles.rowLabel}>Language</Text>
              <Text style={dynamicStyles.rowSubtext}>English (US)</Text>
            </View>
            <FontAwesome
              name="chevron-right"
              size={14}
              color={colors['app-text-muted'] ?? colors.placeHolderColor}
            />
          </Pressable>
        </View>

        <Text style={dynamicStyles.sectionHeading}>APP BEHAVIOR</Text>
        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.row}>
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="refresh" size={18} color="#111318" />
            </View>
            <Text style={dynamicStyles.rowLabel}>Low Data Mode</Text>
            <Switch
              value={lowDataMode}
              onValueChange={onLowDataModeChange}
              thumbColor={switchThumbColor}
              trackColor={switchTrack}
              ios_backgroundColor={switchTrack.false}
            />
          </View>
          <View style={dynamicStyles.row}>
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="exchange" size={18} color="#111318" />
            </View>
            <Text style={dynamicStyles.rowLabel}>Sync over Wi-Fi</Text>
            <Switch
              value={syncOverWifi}
              onValueChange={onSyncOverWifiChange}
              thumbColor={switchThumbColor}
              trackColor={switchTrack}
              ios_backgroundColor={switchTrack.false}
            />
          </View>
        </View>

        <Text style={dynamicStyles.sectionHeading}>PRIVACY & SECURITY</Text>
        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.row}>
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="trash-o" size={18} color="#111318" />
            </View>
            <Text style={dynamicStyles.rowLabel}>Clear Cache</Text>
            <Pressable
              onPress={onClearCache}
              style={({ pressed }) => [
                dynamicStyles.clearButton,
                pressed && dynamicStyles.pressed,
              ]}
            >
              <Text style={dynamicStyles.clearButtonText}>CLEAR</Text>
            </Pressable>
          </View>
          <Pressable
            onPress={onPrivacyPolicyPress}
            style={({ pressed }) => [
              dynamicStyles.row,
              dynamicStyles.rowPressable,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="shield" size={18} color="#111318" />
            </View>
            <Text style={dynamicStyles.rowLabel}>Privacy Policy</Text>
            <FontAwesome
              name="chevron-right"
              size={14}
              color={colors['app-text-muted'] ?? colors.placeHolderColor}
            />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    sectionHeading: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      color: '#616F89',
      letterSpacing: 0.5,
      marginBottom: margin.sm,
      marginTop: margin.lg,
    },
    card: {
      alignSelf: 'stretch',
      backgroundColor: colors['app-bg'],
      borderRadius: borderRadius.xl,
      padding: paddingTokens.lg,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },
        android: { elevation: 3 },
      }),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: paddingTokens.md,
      paddingHorizontal: 0,
    },
    rowPressable: {},
    pressed: { opacity: 0.85 },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: '#F0F2F4',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.md,
    },
    rowLabel: {
      flex: 1,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    rowTextWrap: {
      flex: 1,
    },
    rowSubtext: {
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      marginTop: 2,
    },
    clearButton: {
      paddingVertical: paddingTokens.xs,
      paddingHorizontal: paddingTokens.sm,
    },
    clearButtonText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-primary-dark'] ?? colors['tertiary'] ?? '#036FED',
    },
  });
