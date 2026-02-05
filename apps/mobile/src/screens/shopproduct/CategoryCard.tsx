import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { borderRadius, margin, useTheme } from '@glen-raven/ui/themes';
type Props = {
    title: string;
    image: any;
    onPress?: () => void;
};
const CategoryCard: React.FC<Props> = ({ title, image, onPress }) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
  const imageSource = typeof image === 'string' ? { uri: image } : image;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={dynamicStyles.container}
    >
      <ImageBackground
        source={imageSource}
        style={dynamicStyles.image}
        imageStyle={dynamicStyles.imageRadius}
      >
        <View style={dynamicStyles.overlay} />
        <Text style={dynamicStyles.title}>{title}</Text>

        <View style={dynamicStyles.iconCircle}>
          <Ionicons
            name="arrow-forward"
            size={25}
            color="#fff"
            style={{ transform: [{ rotate: '-45deg' }] }}
          />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default CategoryCard;

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      height: 130,
      marginBottom: margin.lg,
    },
    image: {
      flex: 1,
      justifyContent: 'flex-end',
      width: '97%',
      height: '100%',
    },
    imageRadius: {
      borderRadius: borderRadius.xl,
    },
    overlay: {
      borderRadius: borderRadius.xl,
    },
    title: {
      color: colors['primary-foreground'],
      fontSize: 16,
      fontWeight: '600',
      left: 10,
      bottom: 10,
    },
    iconCircle: {
      position: 'absolute',
      right: 12,
      bottom: 12,
      width: '35%',
      height: '48%',
      borderRadius: 100,
      borderWidth: 1,
      borderColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
