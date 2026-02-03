import { useTheme } from '@glen-raven/ui/themes';
import { margin } from '@glen-raven/ui';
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
    const activeGradient = {
        colors: ['#00004d', '#000080'] as [string, string, ...string[]],
        start: { x: 0, y: 0 },
        end: { x: 1, y: 0 },
    };

    const dynamicStyles = styles(colors);

    const renderHighlightedText = (text: string) => {
        const parts = text.split('|');
        return parts.map((part, index) => {
            if (index % 2 === 1) {
                return (
                    <View key={index} style={dynamicStyles.highlightContainer}>
                        <Text style={dynamicStyles.highlightText}>{part}</Text>
                    </View>
                );
            }
            return (
                <Text key={index} style={dynamicStyles.shippingText}>
                    {part}
                </Text>
            );
        });
    };

    return (
        <View style={dynamicStyles.container}>
            <Carousel
                loop
                width={width}
                height={130}
                autoPlay={true}
                autoPlayInterval={3000}
                data={carouselList}
                scrollAnimationDuration={1000}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingOffset: 70,
                    parallaxScrollingScale: 0.9,
                    parallaxAdjacentItemScale: 0.8,
                }}
                onSnapToItem={index => setActiveIndex(index)}
                renderItem={({ item }: any) => (
                    <View style={dynamicStyles.carouselItem}>
                        <LinearGradient
                            colors={activeGradient.colors}
                            start={activeGradient.start || { x: 0, y: 0 }}
                            end={activeGradient.end || { x: 1, y: 0 }}
                            style={dynamicStyles.banner}
                        >
                            <View style={dynamicStyles.bannerContent}>
                                <View style={dynamicStyles.bannerTextContainer}>
                                    <View style={dynamicStyles.labelRow}>
                                        {renderHighlightedText(item.label)}
                                    </View>
                                    <Text style={dynamicStyles.bannerSubtext}>
                                        {item.description}
                                    </Text>
                                </View>
                                <MaterialCommunityIcons
                                    name="truck-fast"
                                    size={100}
                                    color="rgba(255, 255, 255, 0.15)"
                                    style={dynamicStyles.truckIcon}
                                />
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
                            activeIndex === index && dynamicStyles.activeDot,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = (_colors: any) =>
    StyleSheet.create({
        container: {
            marginTop: margin.md,
        },
        carouselItem: {
            alignItems: 'center',
            justifyContent: 'center',
        },
        banner: {
            width: width * 0.94,
            height: 120,
            borderRadius: 24,
            padding: 24,
            justifyContent: 'center',
        },
        bannerContent: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            overflow: 'hidden',
        },
        bannerTextContainer: {
            flex: 1,
            zIndex: 1,
        },
        labelRow: {
            flexDirection: 'row',
            alignItems: 'center',
            flexWrap: 'wrap',
            marginBottom: 8,
        },
        shippingText: {
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
        },
        highlightContainer: {
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 6,
            marginHorizontal: 6,
        },
        highlightText: {
            color: '#000000',
            fontSize: 18,
            fontWeight: '700',
        },
        bannerSubtext: {
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 14,
            lineHeight: 20,
            maxWidth: '85%',
        },
        truckIcon: {
            position: 'absolute',
            right: -20,
            bottom: -30,
            transform: [{ rotate: '-5deg' }],
        },
        pagination: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            // marginTop: 16,
            gap: 8,
        },
        dot: {
            width: 14,
            height: 4,
            backgroundColor: '#717171',
            borderRadius: 2,
        },
        activeDot: {
            backgroundColor: '#3b82f6',
            width: 32,
        },
    });

export default PromoCarousel;
