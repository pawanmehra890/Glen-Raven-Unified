import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import {
  AppPreferenceIcon,
  ArrowDiagonalIcon,
  ArrowForwardIcon,
  ChatWithUsIcon,
  CompanyDetailsIcon,
  CustomerCareIcon,
  DistributionCenterIcon,
  DownloadCatalogIcon,
  LogOutIcon,
  MyListIcon,
  OrdersIcon,
  PaymentMethodsIcon,
  PoliciesIcon,
  QuickOrderIcon,
  SecurityIcon,
  ShippingAddressesIcon,
  TermConditionIcon,
} from '@/assets/icons';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme, useIconSize } from '@glen-raven/ui/themes';

import type { ProfileData } from './index';

type AccountCardProps = {
  title: string;
  icon: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

type GeneralRowProps = {
  title: string;
  icon: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

interface Props {
  profile: ProfileData | null;
  onGoToAppPreference?: () => void;
  onGoToDownloadCatalog?: () => void;
  onGoToCompanyDetails: () => void;
  onGoToShippingAddresses: () => void;
  onGoToMyList: () => void;
  onGoToQuickOrder: () => void;
  onGoToOrders: () => void;
  onGoToSecurity: () => void;
  onGoToCustomerCare?: () => void;
  onGoToTermsAndConditions?: () => void;
  onGoToPolicies?: () => void;
  onGoToChatWithUs?: () => void;
  onGoToPaymentMethods?: () => void;
  onGoToProfileDetails: () => void;
  onLogout: () => void;
  isLoggingOut?: boolean;
}

export default function ProfileView({
  profile,
  onGoToAppPreference,
  onGoToCompanyDetails,
  onGoToDownloadCatalog,
  onGoToShippingAddresses,
  onGoToMyList,
  onGoToQuickOrder,
  onGoToOrders,
  onGoToSecurity,
  onGoToCustomerCare,
  onGoToTermsAndConditions,
  onGoToPolicies,
  onGoToChatWithUs,
  onGoToPaymentMethods,
  onGoToProfileDetails,
  onLogout,
  isLoggingOut = false,
}: Props) {
  const { colors } = useTheme();
  const iconSize = useIconSize('lg');
  const iconSizeSm = useIconSize(18);
  const iconSizeXs = useIconSize(16);
  const dynamicStyles = styles(colors);

  const fullName = profile
    ? `${profile.firstName} ${profile.lastName}`.trim()
    : '—';
  const email = profile?.email || '—';

  const AccountCard: React.FC<AccountCardProps> = ({
    title,
    icon,
    onPress,
    style,
  }) => {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          dynamicStyles.accountCard,
          pressed && dynamicStyles.cardPressed,
          style,
        ]}
      >
        <View style={dynamicStyles.accountCardRow}>
          <View style={dynamicStyles.iconBg}>{icon}</View>
          <Text style={dynamicStyles.accountCardTitle} numberOfLines={2}>
            {title}
          </Text>
        </View>
      </Pressable>
    );
  };

  const GeneralRow: React.FC<GeneralRowProps> = ({
    title,
    icon,
    onPress,
    style,
  }) => {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          dynamicStyles.generalRow,
          pressed && dynamicStyles.cardPressed,
          style,
        ]}
      >
        <View style={dynamicStyles.generalLeft}>
          <View style={dynamicStyles.iconBg}>{icon}</View>
          <Text style={dynamicStyles.generalTitle} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <ArrowForwardIcon width={iconSizeSm} height={iconSizeSm} />
      </Pressable>
    );
  };

  return (
    <ScrollView
      style={dynamicStyles.screen}
      contentContainerStyle={dynamicStyles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={dynamicStyles.title}>My Profile</Text>

      <Pressable
        onPress={onGoToProfileDetails}
        style={({ pressed }) => pressed && dynamicStyles.cardPressed}
      >
        <LinearGradient
          colors={[
            colors['app-button-primary-dark'],
            colors['app-button-primary-light'],
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={dynamicStyles.profileCard}
        >
          <View style={dynamicStyles.cardContent}>
            <View style={dynamicStyles.cardTopRow}>
              <Text style={dynamicStyles.profileName}>{fullName}</Text>
              <ArrowDiagonalIcon width={iconSizeXs} height={iconSizeXs} />
            </View>

            <Text style={dynamicStyles.profileEmail}>{email}</Text>

            <View style={dynamicStyles.badge}>
              <Text style={dynamicStyles.badgeText}>
                Trivantage Plus Member
              </Text>
            </View>
          </View>
        </LinearGradient>
      </Pressable>

      <Text style={dynamicStyles.sectionTitle}>Account Management</Text>

      <View style={dynamicStyles.grid}>
        <View style={dynamicStyles.row}>
          <AccountCard
            title="Company Details"
            icon={<CompanyDetailsIcon width={iconSize} height={iconSize} />}
            onPress={onGoToCompanyDetails}
          />
          <AccountCard
            title="Shipping Addresses"
            icon={<ShippingAddressesIcon width={iconSize} height={iconSize} />}
            onPress={onGoToShippingAddresses}
          />
        </View>

        <View style={dynamicStyles.row}>
          <AccountCard
            title="Payment Details"
            icon={<PaymentMethodsIcon width={iconSize} height={iconSize} />}
            onPress={onGoToPaymentMethods ?? onGoToCompanyDetails}
          />
          <AccountCard
            title="Orders"
            icon={<OrdersIcon width={iconSize} height={iconSize} />}
            onPress={onGoToOrders}
          />
        </View>

        <View style={dynamicStyles.row}>
          <AccountCard
            title="My List"
            icon={<MyListIcon width={iconSize} height={iconSize} />}
            onPress={onGoToMyList}
          />
          <AccountCard
            title="Quick Order"
            icon={<QuickOrderIcon width={iconSize} height={iconSize} />}
            onPress={onGoToQuickOrder}
          />
        </View>
      </View>

      <Text style={dynamicStyles.sectionTitle}>General</Text>

      <View style={dynamicStyles.generalList}>
        <GeneralRow
          title="App Preferences"
          icon={<AppPreferenceIcon width={iconSize} height={iconSize} />}
          onPress={onGoToAppPreference ?? onGoToCompanyDetails}
        />
        <GeneralRow
          title="Security"
          icon={<SecurityIcon width={iconSize} height={iconSize} />}
          onPress={onGoToSecurity}
        />
        <GeneralRow
          title="Distribution Center"
          icon={<DistributionCenterIcon width={iconSize} height={iconSize} />}
          onPress={onGoToCompanyDetails}
        />
        <GeneralRow
          title="Customer Care"
          icon={<CustomerCareIcon width={iconSize} height={iconSize} />}
          onPress={onGoToCustomerCare ?? onGoToCompanyDetails}
        />
        {/* <GeneralRow
          title="Chat With Us"
          icon={<ChatWithUsIcon width={24} height={24} />}
          onPress={onGoToChatWithUs ?? onGoToCompanyDetails}
        /> */}
        <GeneralRow
          title="Terms & Conditions"
          icon={<TermConditionIcon width={iconSize} height={iconSize} />}
          onPress={onGoToTermsAndConditions ?? onGoToCompanyDetails}
        />
        <GeneralRow
          title="Policies"
          icon={<PoliciesIcon width={iconSize} height={iconSize} />}
          onPress={onGoToPolicies ?? onGoToCompanyDetails}
        />
        <GeneralRow
          title="Download Catalog"
          icon={<DownloadCatalogIcon width={iconSize} height={iconSize} />}
          onPress={onGoToCompanyDetails}
        />
      </View>

      <Pressable
        onPress={onLogout}
        disabled={isLoggingOut}
        style={({ pressed }) => [
          dynamicStyles.logoutBtn,
          pressed && dynamicStyles.logoutPressed,
        ]}
      >
        <LogOutIcon width={iconSizeSm} height={iconSizeSm} />
        <Text style={dynamicStyles.logoutText}>
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </Text>
      </Pressable>

      <Text style={dynamicStyles.versionText}>
        Version 2.4.1 • Build 2025.03
      </Text>
    </ScrollView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
      paddingBottom: 80,
    },

    title: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
      textAlign: 'center',
      marginVertical: margin.sm,
    },

    profileCard: {
      marginTop: margin.lg,
      width: '100%',
      height: 120,
      borderRadius: borderRadius['2xl'],
      padding: paddingTokens.xl,
      overflow: 'hidden',
    },

    cardContent: {
      flex: 1,
      justifyContent: 'center',
    },

    cardTopRow: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    profileName: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-button-text-light'],
    },

    profileEmail: {
      marginTop: margin.xs,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-on-primary-muted'],
      marginBottom: margin.sm,
    },

    badge: {
      marginTop: margin.sm,
      width: 170,
      height: 22,
      backgroundColor: colors['app-danger'],
      borderRadius: borderRadius.full,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: paddingTokens.md,
    },

    badgeText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-button-text-light'],
    },

    sectionTitle: {
      marginTop: margin.xl,
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
    },

    grid: {
      marginTop: margin.md,
      gap: 12,
    },

    row: {
      flexDirection: 'row',
      gap: 12,
    },

    accountCard: {
      flex: 1,
      height: 80,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-bg'],
      padding: paddingTokens.lg,
      gap: 10,

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },
        android: {
          elevation: 3,
        },
      }),
    },

    generalList: {
      marginTop: margin.md,
      gap: 12,
    },

    generalRow: {
      alignSelf: 'stretch',
      minHeight: 72,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-bg'],
      padding: paddingTokens.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },
        android: {
          elevation: 3,
        },
      }),
    },

    generalLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
      flex: 1,
      minWidth: 0,
    },

    generalTitle: {
      flex: 1,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-input-text'],
    },

    cardPressed: {
      opacity: 0.85,
    },

    accountCardRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
    },

    iconBg: {
      width: 48,
      height: 48,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-icon-bg'],
      alignItems: 'center',
      justifyContent: 'center',
    },

    accountCardTitle: {
      flex: 1,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
    },

    logoutBtn: {
      marginTop: 50,
      alignSelf: 'stretch',
      minHeight: 58,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-bg'],
      borderWidth: 1,
      borderColor: colors['app-border-subtle'],
      paddingVertical: paddingTokens.md,
      paddingHorizontal: paddingTokens.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: paddingTokens.md,
      columnGap: 10,

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: {
          elevation: 2,
        },
      }),
    },

    logoutPressed: {
      opacity: 0.9,
    },

    logoutText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-danger'],
      textAlign: 'center',
    },

    versionText: {
      marginTop: margin.md,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'],
      textAlign: 'center',
    },
  });
