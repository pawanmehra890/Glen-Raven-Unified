import { ChatBox } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { fontSize, fontWeight } = typography;
interface HomeHeaderProps {
  searchbtn: () => void;
}

const HomeHeader = ({ searchbtn }: HomeHeaderProps) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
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
            size={20}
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
          <ChatBox />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      marginHorizontal: margin.md,
      paddingTop: padding.md,
      paddingHorizontal: padding.md,
      marginBottom: margin.sm,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: margin.xl,
    },
    locationContainer: {
      flexDirection: 'column',
    },
    deliverToText: {
      fontSize: fontSize.sm,
      color: colors['app-primary'],
    },
    locationText: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.medium,
      color: colors['app-primary'],
    },
    plusBadge: {
      paddingHorizontal: padding.md,
      paddingVertical: padding.sm,
      borderRadius: borderRadius.xxl,
    },
    plusBadgeText: {
      color: colors['app-bg'],
      fontSize: fontSize.sm,
      fontWeight: fontWeight.medium,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    searchContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors['app-button-text-light'],
      borderTopLeftRadius: borderRadius['2xl'],
      borderBottomLeftRadius: borderRadius['2xl'],
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
      paddingHorizontal: padding.md,
      height: 44,
      borderWidth: borderRadius.xss,
      borderColor: colors['app-divider'],
    },
    searchIcon: {
      marginRight: margin.md,
    },
    searchInput: {
      flex: 1,
      fontSize: fontSize.sm,
      color: colors['app-button-text-dark'],
    },
    filterButton: {
      width: 44,
      height: 44,
      justifyContent: 'center',
      alignItems: 'center',
      borderTopLeftRadius: borderRadius.md,
      borderBottomLeftRadius: borderRadius.md,
      borderTopRightRadius: borderRadius['2xl'],
      borderBottomRightRadius: borderRadius['2xl'],
      backgroundColor: colors['app-bg-paper'],
      borderWidth: borderRadius.xss,
      borderColor: colors['app-divider'],
    },
  });

export default HomeHeader;
