import React from 'react';
import { useRouter } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { EditIcon } from '@/assets/icons';
import { Header } from '@/src/components/ui/Header';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { CompanyDetailsData } from './index';

interface Props {
  company: CompanyDetailsData | null;
  onEdit?: () => void;
}

export default function CompanyDetailsView({ company, onEdit }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const handleBack = () => {
    router.back();
  };

  const cityStateZip = [
    company?.city?.trim(),
    company?.state?.trim(),
    company?.zip?.trim(),
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header
        title="Company Details"
        onBack={handleBack}
        // {...(onEdit
        //   ? {
        //       onRightPress: onEdit,
        //       rightIcon: <EditIcon width={14} height={14} />,
        //     }
        //   : {})}
      />

      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.scrollContent,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Text style={[dynamicStyles.pageTitle, dynamicStyles.pageTitleFirst]}>
          Company Information
        </Text>

        <View style={dynamicStyles.card}>
          <Field label="Company" value={company?.companyName} />
          <Field label="Account" value={company?.account} />
          <Field label="Street Address" value={company?.streetAddress} />
          <Field label="Apartment" value={company?.apartment} />
          <Field label="City, State, Zip" value={cityStateZip} />
          <Field label="Country" value={company?.country} isLast />
        </View>

        <Text style={dynamicStyles.pageTitle}>Contact Details</Text>

        <View style={dynamicStyles.card}>
          <Field label="Day Phone" value={company?.dayPhone} />
          <Field label="Evening Phone" value={company?.eveningPhone} />
          <Field label="Mobile Number" value={company?.mobileNumber} />
          <Field label="Email" value={company?.email} isLast />
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  function Field({
    label,
    value,
    isLast,
  }: {
    label: string;
    value?: string | null;
    isLast?: boolean;
  }) {
    const displayValue =
      value !== null && value !== undefined && String(value).trim()
        ? String(value)
        : '-- --';

    return (
      <View style={dynamicStyles.fieldBlock}>
        <Text style={dynamicStyles.label}>{label}</Text>
        <Text style={dynamicStyles.value}>{displayValue}</Text>
        {!isLast && <View style={dynamicStyles.divider} />}
      </View>
    );
  }
}

const styles = (colors: any) =>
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

    pageTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
      marginBottom: margin.md,
      marginTop: 34,
    },
    pageTitleFirst: {
      marginTop: margin.sm,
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

    fieldBlock: { gap: 8 },

    label: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-label-muted'],
      marginBottom: 5,
    },

    value: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-login-title'],
    },

    divider: {
      alignSelf: 'stretch',
      height: 0.5,
      backgroundColor: colors['app-divider'],
      marginTop: margin.sm,
      marginBottom: margin.sm,
    },
  });
