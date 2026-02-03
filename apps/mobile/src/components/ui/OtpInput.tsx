import { useTheme } from '@glen-raven/ui/themes';
import { useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

interface Props {
    value: string;
    onChange: (v: string) => void;
    length?: number;
}

export default function OtpInput({ value, onChange, length = 4 }: Props) {
    const { colors } = useTheme();
    const inputs = Array(length).fill(0);
    const refs = useRef<(TextInput | null)[]>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const handleChange = (text: string, idx: number) => {
        let newValue = value.split('');
        if (text.length > 1) {
            // Paste case
            newValue = text.split('').slice(0, length);
        } else {
            newValue[idx] = text;
        }
        const joined = newValue.join('').replace(/[^0-9]/g, '').slice(0, length);
        onChange(joined);
        if (text && idx < length - 1) refs.current[idx + 1]?.focus();
        if (!text && idx > 0) refs.current[idx - 1]?.focus();
    };

    return (
        <View style={styles(colors).row}>
            {inputs.map((_, idx) => (
                <TextInput
                    key={idx}
                    ref={ref => { refs.current[idx] = ref; }}
                    style={[styles(colors).input, (focusedIndex === idx || !!value[idx]) && styles(colors).focusedInput]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={value[idx] || ''}
                    onChangeText={text => handleChange(text, idx)}
                    onFocus={() => setFocusedIndex(idx)}
                    onBlur={() => setFocusedIndex(null)}
                    onKeyPress={({ nativeEvent }) => {
                        if (nativeEvent.key === 'Backspace' && !value[idx] && idx > 0) {
                            refs.current[idx - 1]?.focus();
                        }
                    }}
                    autoFocus={idx === 0}
                    textAlign="center"
                    returnKeyType="next"
                />
            ))}
        </View>
    );
}

const styles = (colors: any) => StyleSheet.create({
    row: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
    input: {
        width: '16%',
        height: '100%',
        borderRadius: 50,
        borderWidth: 1.5,
        borderColor: colors['app-input-border'],
        backgroundColor: colors.textInputBgColor,
        fontSize: 22,
        marginHorizontal: 8,
        color: colors['app-text'],
    },
    focusedInput: {
        borderColor: colors['app-primary'],
    },
});
