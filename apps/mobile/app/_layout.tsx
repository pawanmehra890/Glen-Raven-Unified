import { Stack } from "expo-router";
import { ThemeProvider, useTheme } from "@glen-raven/ui/themes";

function RootLayoutContent() {
    const { colors } = useTheme();
    
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.primary,
                },
                headerTintColor: "#fff",
                headerTitleStyle: {
                    fontWeight: "bold",
                },
            }}
        >
            <Stack.Screen name="index" options={{ title: "Glen Raven" }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <ThemeProvider>
            <RootLayoutContent />
        </ThemeProvider>
    );
}
