import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import UAInput from './components/UAInput';
import type { UpdateAddressData } from './index';

type FocusField = keyof UpdateAddressData | null;

interface Props {
  address: UpdateAddressData | null;
  onChange: (next: UpdateAddressData | null) => void;
  onBack: () => void;
  onSubmit: (values: UpdateAddressData) => void;
}

export default function UpdateAddressView({
  address,
  onChange,
  onBack,
  onSubmit,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [focusedField, setFocusedField] = useState<FocusField>(null);

  const values = useMemo<UpdateAddressData>(() => {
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

  const setField = <K extends keyof UpdateAddressData>(key: K, val: string) => {
    onChange({ ...values, [key]: val });
  };

  const handleSubmit = () => {
    onSubmit(values);
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Update Address" onBack={onBack} />

      <ScrollView
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <UAInput
          iconName="business-outline"
          placeholder="Company Name"
          value={values.companyName}
          onChangeText={v => setField('companyName', v)}
          isFocused={focusedField === 'companyName'}
          onFocusField={() => setFocusedField('companyName')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="person-outline"
          placeholder="First Name"
          value={values.firstName}
          onChangeText={v => setField('firstName', v)}
          isFocused={focusedField === 'firstName'}
          onFocusField={() => setFocusedField('firstName')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="person-outline"
          placeholder="Last Name"
          value={values.lastName}
          onChangeText={v => setField('lastName', v)}
          isFocused={focusedField === 'lastName'}
          onFocusField={() => setFocusedField('lastName')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="call-outline"
          placeholder="Phone No"
          value={values.phoneNo}
          onChangeText={v => setField('phoneNo', v)}
          keyboardType="phone-pad"
          isFocused={focusedField === 'phoneNo'}
          onFocusField={() => setFocusedField('phoneNo')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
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

        <UAInput
          iconName="globe-outline"
          placeholder="Country/Region"
          value={values.countryRegion}
          onChangeText={v => setField('countryRegion', v)}
          isFocused={focusedField === 'countryRegion'}
          onFocusField={() => setFocusedField('countryRegion')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="location-outline"
          placeholder="Street Address"
          value={values.streetAddress}
          onChangeText={v => setField('streetAddress', v)}
          isFocused={focusedField === 'streetAddress'}
          onFocusField={() => setFocusedField('streetAddress')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="home-outline"
          placeholder="Address Line 1"
          value={values.addressLine1}
          onChangeText={v => setField('addressLine1', v)}
          isFocused={focusedField === 'addressLine1'}
          onFocusField={() => setFocusedField('addressLine1')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="business-outline"
          placeholder="City"
          value={values.city}
          onChangeText={v => setField('city', v)}
          isFocused={focusedField === 'city'}
          onFocusField={() => setFocusedField('city')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
          iconName="map-outline"
          placeholder="State"
          value={values.state}
          onChangeText={v => setField('state', v)}
          isFocused={focusedField === 'state'}
          onFocusField={() => setFocusedField('state')}
          onBlurField={() => setFocusedField(null)}
        />

        <UAInput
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
          onPress={handleSubmit}
          variant="primary"
          size="medium"
          fullWidth
          containerStyle={dynamicStyles.submitBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
      rowGap: margin.md,
    },

    submitBtn: {
      marginTop: margin.sm,
      borderRadius: borderRadius.lg,
    },
  });
