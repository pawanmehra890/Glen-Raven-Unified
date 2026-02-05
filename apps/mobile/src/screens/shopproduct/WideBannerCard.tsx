import { typography, padding, margin } from '@glen-raven/ui';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@glen-raven/ui/themes';
import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';


type Props = {
    title: string;
    image: string;
};

const { fontSize, fontWeight, lineHeight } = typography;

const WideBannerCard: React.FC<Props> = ({ title, image }) => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);

    return (
        <TouchableOpacity activeOpacity={0.9} style={dynamicStyles.container}>
            <ImageBackground source={image} style={dynamicStyles.image} imageStyle={dynamicStyles.radius}>
                <View style={dynamicStyles.overlay} />
                <Text style={dynamicStyles.title}>{title}</Text>

                <View style={dynamicStyles.iconCircle}>
                    <Ionicons name="arrow-forward" size={25} color="#fff" style={{ transform: [{ rotate: '-45deg' }] }} />
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

export default WideBannerCard;

const styles = (colors: any) => StyleSheet.create({
    container: {
        height: 120,
        marginRight: margin.xl,
        marginBottom: margin.lg
    },
    image: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 14,
    },
    radius: {
        borderRadius: 16,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.cardOverlay,
        borderRadius: 16,
    },
    title: {
        color: '#fff',
        fontSize: fontSize.xl,
        fontWeight: fontWeight.bold,
    },
    iconCircle: {
        position: 'absolute',
        right: 12,
        bottom: 12,
        width: '19%',
        height: '70%',
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
