import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';
import { useRouter } from 'expo-router';
import { margin, padding as paddingTokens } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import BCTextInput from '../../components/ui/BCTextInput';
// import AddAddressData from '../../components/ui/ProductDetailsView';
import AddAddressData from '../../components/ui/ProductDetailsView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
type FocusField = keyof AddAddressData | null;

interface Props {
    address: AddAddressData | null;
    onChange: (next: AddAddressData) => void;

    onBack: () => void;
    onSubmit: () => void;
}

export default function AddAddressView({
    address,
    onChange,


}: Props) {
    const { colors } = useTheme();
    const router = useRouter();

    const styles = useMemo(() => makeStyles(colors), [colors]);

    const [focusedField, setFocusedField] = useState<FocusField>(null);

    const values = useMemo<AddAddressData>(() => {
        return (
            address ?? {
                companyName: '',
                firstName: '',
                lastName: '',
                phoneNo: '',
                emailAddress: '',
                countryRegion: '',
                streetAddress: '',
                addressLine1: '',
                city: '',
                state: '',
                zipPostalCode: '',
            }
        );
    }, [address]);

    const setField = <K extends keyof AddAddressData>(key: K, val: string) => {
        onChange({ ...values, [key]: val });
    };
    const insets = useSafeAreaInsets();
    const onSubmit = () => {

        router.back();
    }
    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            <Header title="Add New Address" onBack={onSubmit} />

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <BCTextInput
                    iconName="business-outline"
                    placeholder="Company Name"
                    value={values.companyName}
                    onChangeText={v => setField('companyName', v)}
                    isFocused={focusedField === 'companyName'}
                    onFocusField={() => setFocusedField('companyName')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="person-outline"
                    placeholder="First Name"
                    value={values.firstName}
                    onChangeText={v => setField('firstName', v)}
                    isFocused={focusedField === 'firstName'}
                    onFocusField={() => setFocusedField('firstName')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="person-outline"
                    placeholder="Last Name"
                    value={values.lastName}
                    onChangeText={v => setField('lastName', v)}
                    isFocused={focusedField === 'lastName'}
                    onFocusField={() => setFocusedField('lastName')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="call-outline"
                    placeholder="Phone No"
                    value={values.phoneNo}
                    onChangeText={v => setField('phoneNo', v)}
                    keyboardType="phone-pad"
                    isFocused={focusedField === 'phoneNo'}
                    onFocusField={() => setFocusedField('phoneNo')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="mail-outline"
                    placeholder="Email Address"
                    value={values.emailAddress}
                    onChangeText={v => setField('emailAddress', v)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    isFocused={focusedField === 'emailAddress'}
                    onFocusField={() => setFocusedField('emailAddress')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="globe-outline"
                    placeholder="Country/Region"
                    value={values.countryRegion}
                    onChangeText={v => setField('countryRegion', v)}
                    isFocused={focusedField === 'countryRegion'}
                    onFocusField={() => setFocusedField('countryRegion')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="location-outline"
                    placeholder="Street Address"
                    value={values.streetAddress}
                    onChangeText={v => setField('streetAddress', v)}
                    isFocused={focusedField === 'streetAddress'}
                    onFocusField={() => setFocusedField('streetAddress')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="home-outline"
                    placeholder="Address Line 1"
                    value={values.addressLine1}
                    onChangeText={v => setField('addressLine1', v)}
                    isFocused={focusedField === 'addressLine1'}
                    onFocusField={() => setFocusedField('addressLine1')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="business-outline"
                    placeholder="City"
                    value={values.city}
                    onChangeText={v => setField('city', v)}
                    isFocused={focusedField === 'city'}
                    onFocusField={() => setFocusedField('city')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="map-outline"
                    placeholder="State"
                    value={values.state}
                    onChangeText={v => setField('state', v)}
                    isFocused={focusedField === 'state'}
                    onFocusField={() => setFocusedField('state')}
                    onBlurField={() => setFocusedField(null)}
                />

                <BCTextInput
                    iconName="mail-open-outline"
                    placeholder="Zip/Postal Code"
                    value={values.zipPostalCode}
                    onChangeText={v => setField('zipPostalCode', v)}
                    keyboardType="number-pad"
                    isFocused={focusedField === 'zipPostalCode'}
                    onFocusField={() => setFocusedField('zipPostalCode')}
                    onBlurField={() => setFocusedField(null)}
                />

                <Button
                    title="Submit"
                    onPress={onSubmit}
                    variant="primary"
                    size="large"
                    fullWidth
                    containerStyle={styles.submitBtn}
                />
            </ScrollView>
        </View>
    );
}

const makeStyles = (colors: any) =>
    StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors['app-bg'] || '#fff' },
        content: {
            paddingHorizontal: paddingTokens.xl,
            paddingTop: paddingTokens.md,
            paddingBottom: paddingTokens.xl,
            rowGap: margin.md,
        },
        submitBtn: {
            marginTop: margin.xs,
        },
    });
