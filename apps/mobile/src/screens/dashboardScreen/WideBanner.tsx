import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface WideBannerProps {
    title: string;
    subtitle: string;
    buttonText: string;
    image: any;
}

const WideBanner: React.FC<WideBannerProps> = ({ title, subtitle, buttonText, image }) => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    return (
        <View style={dynamicStyles.container}>
            <Image source={image} style={dynamicStyles.bgImage} contentFit="cover" />
            <View style={dynamicStyles.overlay}>
                <Text style={dynamicStyles.title}>{title}</Text>
                <Text style={dynamicStyles.subtitle}>{subtitle}</Text>
                <TouchableOpacity style={dynamicStyles.button}>
                    <Text style={dynamicStyles.buttonText}>{buttonText}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        height: 120,
        marginHorizontal: '5%',
        borderRadius: 15,
        overflow: 'hidden',
        marginVertical: 10,
    },
    bgImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 31, 63, 0.4)',
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        color: colors['app-bg'],
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        color: colors['app-bg'],
        fontSize: 10,
        marginBottom: 10,
    },
    button: {
        backgroundColor: colors['app-bg'],
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    buttonText: {
        color: colors['text-primary'],
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default WideBanner;
