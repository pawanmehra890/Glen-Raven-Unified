import React, { useMemo } from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
    borderRadius,
    padding as paddingTokens,
    typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

type Props = {
    iconName: keyof typeof Ionicons.glyphMap;
    placeholder: string;
    value: string;
    onChangeText: (v: string) => void;

    keyboardType?: 'default' | 'email-address' | 'number-pad' | 'phone-pad';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';

    isFocused?: boolean;
    onFocusField?: () => void;
    onBlurField?: () => void;
};

export default function BCTextInput({
    iconName,
    placeholder,
    value,
    onChangeText,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    isFocused,
    onFocusField,
    onBlurField,
}: Props) {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);

    return (
        <View style={[styles.wrap, isFocused && styles.wrapFocused]}>
            <View style={styles.iconWrap}>
                <Ionicons
                    name={iconName}
                    size={18}
                    color={colors['app-text-muted'] || '#6B7280'}
                />
            </View>

            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors['app-text-muted'] || '#9CA3AF'}
                style={styles.input}
                keyboardType={keyboardType}
                autoCapitalize={autoCapitalize}
                onFocus={onFocusField}
                onBlur={onBlurField}
            />
        </View>
    );
}

const makeStyles = (colors: any) =>
    StyleSheet.create({
        wrap: {
            width: '100%',
            height: 52,
            borderRadius: borderRadius.lg,
            borderWidth: 1,
            borderColor: colors['app-border-subtle'] || '#D1D5DB',
            backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: paddingTokens.md,
            ...Platform.select({
                ios: {
                    shadowColor: colors.foreground || '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.02,
                    shadowRadius: 2,
                },
                android: { elevation: 0 },
            }),
        },
        wrapFocused: {
            borderColor: colors['app-primary'] || '#00012B',
        },
        iconWrap: {
            width: 28,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 10,
        },
        input: {
            flex: 1,
            minWidth: 0,
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.regular,
            color: colors['app-text-primary'] || '#111827',
        },
    });
