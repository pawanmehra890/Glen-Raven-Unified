import { useTheme } from '@glen-raven/ui/themes';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
    strength: 'weak' | 'medium' | 'strong';
    error: string;
    match: boolean;
    hasConfirm: boolean;
}

export default function PasswordStrengthMeter({ strength, error, match, hasConfirm }: Props) {
    const { colors } = useTheme();
    let color = colors['app-text-error'];
    let label = 'Weak';

    // Strength Logic
    if (strength === 'strong') {
        color = colors['app-primary-dark'];
        label = 'Strong';
    } else if (strength === 'medium') {
        color = colors['app-text-warning'];
        label = 'Medium';
    }

    // Error Override
    if (error) {
        label = error;
        color = colors['app-text-error'];
    }

    // Match Logic (Take precedence if confirm field is active)
    if (hasConfirm) {
        if (match) {
            color = colors['app-primary-dark']; // or Success color
            label = 'Passwords match';
        } else {
            color = colors['app-text-error'];
            label = 'Passwords do not match';
        }
    }

    return (
        <View style={styles.row}>
            <Text style={[styles.text, { color }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, marginLeft: 4 },
    text: { fontSize: 13, fontWeight: 'bold' },
});
