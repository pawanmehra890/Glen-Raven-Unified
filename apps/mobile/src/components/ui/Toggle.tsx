import React, { useRef, useEffect } from 'react';
import { View, Animated, Pressable, StyleSheet, ViewStyle } from 'react-native';

interface ToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
  size?: 'small' | 'large';
  activeColor?: string;
  inactiveColor?: string;
}

// Sizes
const SIZES = {
  small: {
    width: 42,
    height: 24,
    thumbSize: 20,
    padding: 2,
  },
  large: {
    width: 51,
    height: 31,
    thumbSize: 27,
    padding: 2,
  },
};

export const Toggle: React.FC<ToggleProps> = ({
  value,
  onValueChange,
  disabled = false,
  style,
  size = 'large',
  activeColor = '#00012B',
  inactiveColor = '#E5E7EB',
}) => {
  const sizeConfig = SIZES[size];
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value, animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [
      sizeConfig.padding - 1,
      sizeConfig.width - sizeConfig.thumbSize - 2 * sizeConfig.padding,
    ],
  });

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [inactiveColor, activeColor],
  });

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[
        styles.container,
        {
          width: sizeConfig.width,
          height: sizeConfig.height,
        },
        style,
        { opacity: disabled ? 0.5 : 1 },
      ]}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width: sizeConfig.width,
            height: sizeConfig.height,
            borderRadius: sizeConfig.height / 2,
            padding: sizeConfig.padding,
            backgroundColor,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              width: sizeConfig.thumbSize,
              height: sizeConfig.thumbSize,
              borderRadius: sizeConfig.thumbSize / 2,
              transform: [{ translateX }],
            },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  track: {
    justifyContent: 'center',
  },
  thumb: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
});

export default Toggle;
