import { useTheme } from '@glen-raven/ui/themes';
import { StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    return (
        <View style={dynamicStyles.container}>
            <Text style={dynamicStyles.text}>Cart Screen</Text>
        </View>
    );
}

const styles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors['background-default'],
    },
    text: {
        color: colors['text-primary'],
        fontSize: 20,
    },
});
