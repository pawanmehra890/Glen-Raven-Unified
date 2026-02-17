import { useTheme, useIconSize } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import { borderRadius } from '@glen-raven/ui';
import {
  PixelRatio,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

const MembershipCard = () => {
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);
  const iconSize = useIconSize('sm');

  //  const benefits = [
  //     { icon: <SeminarIcon />, text: 'MEMBER-ONLY VIRTUAL SEMINARS' },
  //     { icon: <ShippingMembershipIcon />, text: 'FLAT RATE & SAME DAY SHIPPING' },
  //     { icon: <ReducingFeeIcon />, text: 'REDUCED RESTOCKING FEES' },
  //     { icon: <DiscountIcon />, text: 'DISCOUNTS ON PRODUCTS' },
  //     { icon: <MarkingOfferIcon />, text: 'MARKETING SUPPORT*' },
  //     { icon: <MarkingOfferIcon />, text: 'EXCLUSIVE PARTNER OFFERS' },
  //     { icon: <MarkingWarrantyIcon />, text: 'ENHANCED WARRANTY*' },
  //     { icon: <MarkingSampleMemoIcon />, text: 'COMPLIMENTARY VIDEO SAMPLES' },
  //   ];

  const benefits = [
    { icon: 'videocam-outline', text: 'MEMBER-ONLY VIRTUAL SEMINARS' },
    { icon: 'airplane-outline', text: 'FLAT RATE & SAME DAY SHIPPING' },
    { icon: 'stats-chart-outline', text: 'REDUCED RESTOCKING FEES' },
    { icon: 'pricetag-outline', text: 'DISCOUNTS ON PRODUCTS' },
    { icon: 'megaphone-outline', text: 'MARKETING SUPPORT*' },
    { icon: 'shield-checkmark-outline', text: 'EXCLUSIVE PARTNER OFFERS' },
    { icon: 'construct-outline', text: 'ENHANCED WARRANTY*' },
    { icon: 'cube-outline', text: 'COMPLIMENTARY VIDEO SAMPLES' },
  ];

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.accentBorder} />
      <Image
        source={require('@/assets/images/MemberShipCart.png')}
        style={dynamicStyles.bgImage}
      />
      <View style={dynamicStyles.content}>
        <View style={dynamicStyles.header}>
          <Text style={dynamicStyles.plusText}>
            TRIVANTAGE <Text style={dynamicStyles.plusAccent}>PLUS</Text>
          </Text>
        </View>

        <Text style={dynamicStyles.title}>
          Gain a competitive edge with product discounts, exclusive offers and
          more!
        </Text>
        <Text style={dynamicStyles.description}>
          With 50+ product discounts, exclusive offers from partners, flat-rate
          shipping & extended returns - your Trivantage Plus membership gets you
          even more.
        </Text>

        <View style={dynamicStyles.benefitsGrid}>
          {benefits.map((benefit, index) => (
            <View key={index} style={dynamicStyles.benefitItem}>
              <Ionicons
                name={benefit.icon as any}
                size={iconSize}
                style={dynamicStyles.benefitIcon}
                color={colors['app-button-text-dark']}
              />
              <Text style={dynamicStyles.benefitText} numberOfLines={2}>
                {benefit.text}
              </Text>
            </View>
          ))}
        </View>

        <View style={dynamicStyles.buttonRow}>
          <TouchableOpacity style={dynamicStyles.joinButton}>
            <Text style={dynamicStyles.joinButtonText}>JOIN NOW</Text>
          </TouchableOpacity>
          <TouchableOpacity style={dynamicStyles.learnButton}>
            <Text style={dynamicStyles.learnButtonText}>LEARN MORE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      backgroundColor: colors['app-bg'],
      borderRadius: rs(24, scale),
      borderWidth: 1,
      borderColor: '#F0F2F5',
      marginHorizontal: r.margin['2xl'],
      overflow: 'hidden',
      flexDirection: 'row',
    },
    accentBorder: {
      width: rs(8, scale),
      backgroundColor: colors['trivantage-bg'],
    },
    bgImage: {
      width: '2%',
      height: '100%',
      position: 'absolute',
    },
    content: {
      flex: 1,
      padding: r.padding.md,
      backgroundColor: colors['app-bg'],
      paddingVertical: r.padding['2xl'],
    },
    header: {
      marginBottom: r.margin.md,
    },
    plusText: {
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.bold,
      color: colors['app-button-text-dark'],
      fontStyle: 'italic',
    },
    plusAccent: {
      color: colors['trivantage-bg'],
    },
    title: {
      marginRight: r.margin['2xl'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.medium,
      color: colors['app-button-text-dark'],
      marginBottom: r.margin.md,
      letterSpacing: 0.7,
    },
    description: {
      fontSize: r.typography.fontSize.sm,
      color: colors['app-button-text-dark'],
      lineHeight: rs(18, scale),
      marginBottom: r.margin.md,
    },
    benefitsGrid: {
      flex: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: r.margin.md,
      marginTop: r.margin.xl,
    },
    benefitItem: {
      width: '50%',
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: r.margin.sm,
      gap: rs(2, scale),
      paddingRight: r.padding.xs,
    },
    benefitIcon: {
      paddingHorizontal: rs(3, scale),
      backgroundColor: '#fff',
      marginTop: rs(2, scale),
    },
    benefitText: {
      fontSize: rs(8.5, scale),
      fontWeight: r.typography.fontWeight.semibold,
      color: colors['app-button-text-dark'],
      width: '98%',
      paddingHorizontal: r.padding.xs,
    },
    buttonRow: {
      flexDirection: 'row',
      gap: rs(10, scale),
    },
    joinButton: {
      flex: 1,
      backgroundColor: colors['trivantage-bg'],
      height: rs(40, scale),
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    joinButtonText: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.bold,
    },
    learnButton: {
      flex: 1,
      backgroundColor: '#C4C4C4',
      height: rs(40, scale),
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
    },
    learnButtonText: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.bold,
    },
  });
};

export default MembershipCard;
