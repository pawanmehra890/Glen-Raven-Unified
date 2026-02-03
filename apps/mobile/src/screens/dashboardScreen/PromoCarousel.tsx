import { useTheme } from '@glen-raven/ui/themes';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

import Carousel from 'react-native-reanimated-carousel';
interface GradientConfig {
    colors: [string, string, ...string[]];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
}
const { width } = Dimensions.get('window');
interface PromoCarouselProps {
    carouselList: any[];
}

const PromoCarousel = ({ carouselList }: PromoCarouselProps) => {
    const { colors } = useTheme();

    const [activeIndex, setActiveIndex] = useState(0);
    const activeGradient = { colors: ['#00012B', '#00036D'] as [string, string, ...string[]], start: { x: 0, y: 0 }, end: { x: 1, y: 0 } };

    const dynamicStyles = styles(colors);
    return (

        <View style={dynamicStyles.container}>
            <Carousel
                loop
                width={width}
                height={110}
                autoPlay={true}
                autoPlayInterval={3000}
                data={carouselList}
                scrollAnimationDuration={2000}
                onProgressChange={(_, absoluteProgress) => {
                    const index = Math.round(absoluteProgress) % carouselList.length;
                    if (activeIndex !== index) {
                        setActiveIndex(index);
                    }
                }}
                renderItem={({ item }: any) => (
                    <View style={dynamicStyles.carouselItem}>
                        <LinearGradient
                            colors={activeGradient.colors}
                            start={activeGradient.start || { x: 0, y: 0 }}
                            end={activeGradient.end || { x: 1, y: 0 }}
                            style={[
                                dynamicStyles.banner,
                            ]}
                        >

                            <View style={dynamicStyles.bannerContent}>
                                <View style={dynamicStyles.bannerTextContainer}>
                                    <Text style={dynamicStyles.shippingText}>
                                        {item.label}
                                    </Text>
                                    <Text style={dynamicStyles.bannerSubtext}>
                                        {item.description}
                                    </Text>
                                </View>
                                <MaterialCommunityIcons name="truck-fast" size={60} color="rgba(255, 255, 255, 0.2)" style={styles.truckIcon} />
                            </View>
                        </LinearGradient>
                    </View>
                )}
            />

            <View style={dynamicStyles.pagination}>
                {carouselList.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            dynamicStyles.dot,
                            activeIndex === index && dynamicStyles.activeDot
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        marginTop: '5%',
    },
    carouselItem: {
        width: width,
        alignItems: 'center',
        justifyContent: 'center',
    },
    banner: {
        width: width - 20,
        height: 100,
        borderRadius: 15,
        padding: 20,
        justifyContent: 'center',
        // marginRight: 10
    },
    bannerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    bannerTextContainer: {
        flex: 1,
    },
    shippingText: {
        color: colors['app-bg'],
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    highlightText: {
        backgroundColor: colors['app-bg'],
        color: '#00008B',
        paddingHorizontal: 4,
        borderRadius: 4,
    },
    bannerSubtext: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 10,
        lineHeight: 14,
    },
    truckIcon: {
        marginLeft: 10,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 5,
    },
    dot: {
        width: 15,
        height: 4,
        backgroundColor: '#717171',
        borderRadius: 2,
    },
    activeDot: {
        backgroundColor: colors.tertiary,
        width: 30,
    },
});

export default PromoCarousel;
