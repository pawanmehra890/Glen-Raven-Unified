import { BackArrowIcon } from "@/assets/icons";
import { useTheme } from '@glen-raven/ui/themes';
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type IconRenderer =
  | React.ReactNode
  | ((props: { size: number; color: string }) => React.ReactNode);

export interface HeaderProps {
  title: string;
  onBack?: () => void;
  onRightPress?: () => void;
  rightIcon?: IconRenderer;
  rightIconColor?: string;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onBack,
  onRightPress,
  rightIcon,
  rightIconColor,
}) => {
  const { colors } = useTheme();
  const hasRight = !!rightIcon && !!onRightPress;
  const effectiveRightIconColor = rightIconColor || colors['app-primary-dark'];

  const renderRightIcon = () => {
    if (!rightIcon) return null;
    if (typeof rightIcon === "function") {
      return rightIcon({ size: 24, color: effectiveRightIconColor });
    }
    return rightIcon;
  };

  const dynamicStyles = styles(colors);

  return (
    <View style={dynamicStyles.headerContainer}>
      {onBack ? (
        <TouchableOpacity
          onPress={onBack}
          style={dynamicStyles.backButton}
          activeOpacity={0.7}
        >
          <BackArrowIcon height={24} width={24} color={colors['app-primary-dark']} />
        </TouchableOpacity>
      ) : (
        <View style={dynamicStyles.slot} />
      )}

      <Text style={[dynamicStyles.headerTitle, hasRight ? dynamicStyles.titleCentered : dynamicStyles.titleRight]}>
        {title}
      </Text>

      {hasRight ? (
        <TouchableOpacity
          onPress={onRightPress}
          style={dynamicStyles.backButton}
          activeOpacity={0.7}
        >
          <View style={dynamicStyles.rightIconWrap}>{renderRightIcon()}</View>
        </TouchableOpacity>
      ) : (
        <View style={dynamicStyles.slot} />
      )}
    </View>
  );
};

const styles = (colors: any) => StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "transparent",
    marginTop: 10,
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors['app-bg-paper'],
    justifyContent: "center",
    alignItems: "center",
  },
  slot: {
    width: 0,
    height: 0,
  },
  headerTitle: {
    fontSize: 16,
    color: colors['app-text-primary'],
  },
  titleRight: {
    flex: 1,
    marginLeft: 12,
    textAlign: "right",
  },
  titleCentered: {
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
    paddingHorizontal: 80,
  },
  rightIconWrap: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Header;
