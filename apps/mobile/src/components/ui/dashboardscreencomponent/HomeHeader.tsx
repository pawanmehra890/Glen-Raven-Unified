import { ChatBox } from '@/assets/icons';
import { useTheme, useIconSize } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { borderRadius } from '@glen-raven/ui';
import {
  PixelRatio,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface HomeHeaderProps {
  searchbtn: () => void;
}

const HomeHeader = ({ searchbtn }: HomeHeaderProps) => {
  const { colors, responsive } = useTheme();
  const searchIconSize = useIconSize('md');
  const dynamicStyles = styles(colors, responsive);
  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.topRow}>
        <View style={dynamicStyles.locationContainer}>
          <Text style={dynamicStyles.deliverToText}>Deliver to:</Text>
          <Text style={dynamicStyles.locationText}>4444403, Miami</Text>
        </View>
        <LinearGradient
          colors={['#FF3D71', '#F7941D']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={dynamicStyles.plusBadge}
        >
          <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
        </LinearGradient>
      </View>

      <View style={dynamicStyles.searchRow}>
        <TouchableOpacity
          onPress={searchbtn}
          style={dynamicStyles.searchContainer}
        >
          <Ionicons
            name="search-outline"
            size={searchIconSize}
            color={colors['app-button-text-dark']}
            style={dynamicStyles.searchIcon}
          />
          <TextInput
            placeholder="Search Products..."
            placeholderTextColor={colors['app-button-text-dark']}
            style={dynamicStyles.searchInput}
            editable={false}
          />
        </TouchableOpacity>
        <TouchableOpacity style={dynamicStyles.filterButton}>
          <ChatBox width={searchIconSize} height={searchIconSize} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      marginHorizontal: r.margin.md,
      paddingTop: r.padding.md,
      paddingHorizontal: r.padding.md,
      marginBottom: r.margin.sm,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: r.margin.xl,
    },
    locationContainer: {
      flexDirection: 'column',
    },
    deliverToText: {
      fontSize: r.typography.fontSize.sm,
      color: colors['app-primary'],
    },
    locationText: {
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.medium,
      color: colors['app-primary'],
    },
    plusBadge: {
      paddingHorizontal: r.padding.md,
      paddingVertical: r.padding.sm,
      borderRadius: rs(20, scale),
    },
    plusBadgeText: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.medium,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: rs(10, scale),
    },
    searchContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors['app-button-text-light'],
      borderTopLeftRadius: rs(24, scale),
      borderBottomLeftRadius: rs(24, scale),
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
      paddingHorizontal: r.padding.md,
      height: rs(44, scale),
      borderWidth: 1,
      borderColor: colors['app-divider'],
    },
    searchIcon: {
      marginRight: r.margin.md,
    },
    searchInput: {
      flex: 1,
      fontSize: r.typography.fontSize.sm,
      color: colors['app-button-text-dark'],
    },
    filterButton: {
      width: rs(44, scale),
      height: rs(44, scale),
      justifyContent: 'center',
      alignItems: 'center',
      borderTopLeftRadius: borderRadius.md,
      borderBottomLeftRadius: borderRadius.md,
      borderTopRightRadius: rs(24, scale),
      borderBottomRightRadius: rs(24, scale),
      backgroundColor: colors['app-bg-paper'],
      borderWidth: 1,
      borderColor: colors['app-divider'],
    },
  });
};

export default HomeHeader;
