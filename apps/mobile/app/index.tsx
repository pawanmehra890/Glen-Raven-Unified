import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { APP_CONFIG } from "@glen-raven/shared/constants";
import { HomeIcon } from "../assets/icons";
import { useTheme } from "@glen-raven/ui/themes";

export default function HomeScreen() {
    const { colors, mode, setMode, isDark } = useTheme();

    const cycleTheme = () => {
        if (mode === 'light') setMode('dark');
        else if (mode === 'dark') setMode('system');
        else setMode('light');
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <HomeIcon size={48} color={colors.primary} />
                </View>
                <Text style={[styles.title, { color: colors.text }]}>
                    Welcome to {APP_CONFIG.APP_NAME}
                </Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    React Native App with Expo Router
                </Text>

                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Theme Controls</Text>
                    <TouchableOpacity 
                        onPress={cycleTheme}
                        style={[styles.button, { backgroundColor: colors.primary }]}
                    >
                        <Text style={styles.buttonText}>
                            Theme: {mode} {mode === 'system' && `(${isDark ? 'dark' : 'light'})`}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>Monorepo Test</Text>
                    <Text style={[styles.cardText, { color: colors.textSecondary }]}>
                        This mobile app is part of the Glen Raven monorepo. It
                        shares code with the web app through workspace packages.
                    </Text>
                </View>

                <View style={styles.colorGrid}>
                    <View style={[styles.colorBox, { backgroundColor: colors.primary }]}>
                        <Text style={styles.colorText}>Primary</Text>
                    </View>
                    <View style={[styles.colorBox, { backgroundColor: colors.secondary }]}>
                        <Text style={styles.colorText}>Secondary</Text>
                    </View>
                    <View style={[styles.colorBox, { backgroundColor: colors.tertiary }]}>
                        <Text style={styles.colorText}>Tertiary</Text>
                    </View>
                    <View style={[styles.colorBox, { backgroundColor: colors.success }]}>
                        <Text style={styles.colorText}>Success</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 24,
    },
    header: {
        alignItems: "center",
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 8,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 32,
        textAlign: "center",
    },
    card: {
        borderRadius: 12,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 12,
    },
    cardText: {
        fontSize: 14,
        lineHeight: 22,
    },
    button: {
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 12,
    },
    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
    colorGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
    },
    colorBox: {
        width: "48%",
        padding: 20,
        borderRadius: 8,
        alignItems: "center",
    },
    colorText: {
        color: "#ffffff",
        fontWeight: "600",
    },
});
