import { View, Text, StyleSheet } from "react-native";
import { APP_CONFIG } from "@glen-raven/shared/constants";
import { HomeIcon } from "@glen-raven/ui/icons";

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <HomeIcon size={48} color="#036fed" />
                </View>
                <Text style={styles.title}>
                    Welcome to {APP_CONFIG.APP_NAME}
                </Text>
                <Text style={styles.subtitle}>
                    React Native App with Expo Router
                </Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Monorepo Test</Text>
                    <Text style={styles.cardText}>
                        This mobile app is part of the Glen Raven monorepo. It
                        shares code with the web app through workspace packages.
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f9fafb",
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
    },
    header: {
        alignItems: "center",
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1f2937",
        marginBottom: 8,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        color: "#6b7280",
        marginBottom: 32,
        textAlign: "center",
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 20,
        marginBottom: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#1f2937",
        marginBottom: 8,
    },
    cardText: {
        fontSize: 14,
        color: "#6b7280",
        lineHeight: 22,
    },
    button: {
        backgroundColor: "#036fed",
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});
