
import { useTheme } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { fontSize, fontWeight } = typography;

const MembershipCard = () => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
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
            <View style={dynamicStyles.content}>
                <View style={dynamicStyles.header}>
                    <Text style={dynamicStyles.plusText}>TRIVANTAGE <Text style={dynamicStyles.plusAccent}>PLUS</Text></Text>
                </View>

                <Text style={dynamicStyles.title}>Gain a competitive edge with product discounts, exclusive offers and more!</Text>
                <Text style={dynamicStyles.description}>
                    With 50+ product discounts, exclusive offers from partners, flat-rate shipping & extended returns - your Trivantage Plus membership gets you even more.
                </Text>

                <View style={dynamicStyles.benefitsGrid}>
                    {benefits.map((benefit, index) => (
                        <View key={index} style={dynamicStyles.benefitItem}>
                            <Ionicons name={benefit.icon as any} size={16} color={colors['app-button-text-dark']} />
                            <Text style={dynamicStyles.benefitText}>{benefit.text}</Text>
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

const styles = (colors: any) => StyleSheet.create({
    container: {
        backgroundColor: colors['app-bg'],
        borderRadius: borderRadius['2xl'],
        borderWidth: borderRadius.md,
        borderColor: '#F0F2F5',
        marginHorizontal: margin.md,
        marginVertical: margin.md,
        overflow: 'hidden',
        flexDirection: 'row',
    },
    accentBorder: {
        width: 6,
        backgroundColor: colors['destructive-foreground'],
    },
    content: {
        flex: 1,
        padding: padding.md,
    },
    header: {
        marginBottom: margin.md,
    },
    plusText: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
        color: colors['app-button-text-dark'],
        fontStyle: 'italic',
    },
    plusAccent: {
        color: colors['destructive-foreground'],
    },
    title: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.medium,
        color: colors['app-button-text-dark'],
        marginBottom: margin.md,
    },
    description: {
        fontSize: fontSize.sm,
        color: colors['app-button-text-dark'],
        lineHeight: 18,
        marginBottom: margin.md,
    },
    benefitsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: margin.md,
        marginTop: margin.md,
    },
    benefitItem: {
        width: '48%',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: margin.md,
        gap: 8,
    },
    benefitText: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
        color: colors['app-button-text-dark'],
        flex: 1,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 10,
    },
    joinButton: {
        flex: 1,
        backgroundColor: colors['destructive-foreground'],
        height: 40,
        borderRadius: borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    joinButtonText: {
        color: colors['app-bg'],
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
    },
    learnButton: {
        flex: 1,
        backgroundColor: '#C4C4C4',
        height: 40,
        borderRadius: borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    learnButtonText: {
        color: colors['app-bg'],
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
    },
});

export default MembershipCard;
