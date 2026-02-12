import React from 'react';
import { useRouter } from 'expo-router';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Profile, LocationIcon } from '@/assets/icons';
import { UserIcon, PhoneIcon, CityIcon } from '@/assets/icons/ProfileIcons';
import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { ProfileDetailsData } from './index';

interface Props {
  profile: ProfileDetailsData | null;
  onEdit?: () => void;
}

const ROW_CONFIG: Array<{
  key: keyof ProfileDetailsData;
  label: string;
  Icon: React.ComponentType<{
    width?: number;
    height?: number;
    color?: string;
  }>;
  formatValue?: (profile: ProfileDetailsData) => string;
}> = [
  { key: 'firstName', label: 'First Name', Icon: Profile },
  { key: 'lastName', label: 'Last Name', Icon: Profile },
  { key: 'phone', label: 'Phone', Icon: PhoneIcon },
  { key: 'country', label: 'Country', Icon: LocationIcon },
  {
    key: 'city',
    label: 'City & State',
    Icon: CityIcon,
    formatValue: p =>
      [p.city?.trim(), p.state?.trim()].filter(Boolean).join(', ') || '--',
  },
  { key: 'zipCode', label: 'Zip Code', Icon: LocationIcon },
];

export default function ProfileDetailsView({ profile, onEdit }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const fullName = profile
    ? `${profile.firstName} ${profile.lastName}`.trim()
    : '';

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="My Profile" onBack={() => router.back()} />

      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.scrollContent,
          { paddingBottom: insets.bottom + paddingTokens['2xl'] },
        ]}
      >
        <Text style={dynamicStyles.fullName}>{fullName}</Text>
        <Text style={dynamicStyles.email}>{profile?.email ?? '--'}</Text>

        <View style={dynamicStyles.card}>
          {ROW_CONFIG.map(({ key, label, Icon, formatValue }, index) => {
            const value =
              formatValue && profile ? formatValue(profile) : profile?.[key];
            const displayValue =
              value !== null && value !== undefined && String(value).trim()
                ? String(value)
                : '--';
            const isLast = index === ROW_CONFIG.length - 1;

            return (
              <View key={key}>
                <View style={dynamicStyles.row}>
                  <View style={dynamicStyles.iconCircle}>
                    <Icon width={20} height={20} color="#000000" />
                  </View>
                  <View style={dynamicStyles.rowContent}>
                    <Text style={dynamicStyles.label}>{label}</Text>
                    <Text style={dynamicStyles.value}>{displayValue}</Text>
                  </View>
                </View>
                {!isLast && <View style={dynamicStyles.divider} />}
              </View>
            );
          })}
        </View>

        {/* {onEdit && (
          <TouchableOpacity
            style={dynamicStyles.editButtonWrap}
            activeOpacity={0.8}
          >
            <Button
              title="Edit Profile"
              onPress={onEdit}
              variant="primarySolid"
              size="large"
              fullWidth
              containerStyle={dynamicStyles.editButton}
            />
          </TouchableOpacity>
        )} */}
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
    container: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    fullName: {
      fontSize: typography.fontSize['4xl'],
      fontWeight: typography.fontWeight.bold,
      color: '#0D141B',
      marginBottom: margin.xs,
      textAlign: 'center',
    },
    email: {
      fontSize: typography.fontSize.lg,
      color: '#4C739A',
      marginBottom: margin.xl,
      textAlign: 'center',
    },
    card: {
      alignSelf: 'stretch',
      backgroundColor: colors['app-bg'],
      borderRadius: borderRadius.xl,
      padding: paddingTokens.lg,
      rowGap: 10,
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
      alignItems: 'flex-start',
      gap: 12,
    },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: 6,
      backgroundColor: '#F8FAFC',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: paddingTokens.md,
    },
    rowContent: {
      flex: 1,
    },
    label: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: '#4C739A',
      marginBottom: 5,
    },
    value: {
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.medium,
      color: '#0D141B',
    },
    divider: {
      height: 0.5,
      backgroundColor: colors['app-divider'],
      marginTop: margin.sm,
      marginBottom: margin.sm,
    },
    editButtonWrap: {
      marginTop: margin.xl,
      alignSelf: 'stretch',
    },
    editButton: {
      backgroundColor: colors['app-button-primary-bg'],
      borderRadius: borderRadius.lg,
      gradient: {
        colors: [
          colors['app-button-primary-bg'],
          colors['app-button-primary-bg'],
        ],
      },
    },
  });
