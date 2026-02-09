import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';
import { TextInput } from '@/src/components/ui/TextInput';
import { Dropdown } from '@/src/components/ui/Dropdown';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import { Profile, LocationIcon, Email } from '@/assets/icons';
import { PhoneIcon, CityIcon } from '@/assets/icons/ProfileIcons';
import type { DropdownOption } from '@/src/components/ui/Dropdown';
import type { UpdateAddressData } from './index';

const ICON_COLOR = '#000000';

const COUNTRY_OPTIONS: DropdownOption[] = [
  { value: 'United States', label: 'United States' },
  { value: 'Canada', label: 'Canada' },
  { value: 'Mexico', label: 'Mexico' },
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'Australia', label: 'Australia' },
];

const STATE_OPTIONS: DropdownOption[] = [
  { value: 'CA', label: 'CA' },
  { value: 'NY', label: 'NY' },
  { value: 'TX', label: 'TX' },
  { value: 'FL', label: 'FL' },
  { value: 'WA', label: 'WA' },
  { value: 'CO', label: 'CO' },
];

type FocusField = keyof UpdateAddressData | null;

interface Props {
  address: UpdateAddressData | null;
  onChange: (next: UpdateAddressData | null) => void;
  onBack: () => void;
  onSubmit: (values: UpdateAddressData) => void;
  isAddMode?: boolean;
}

export default function UpdateAddressView({
  address,
  onChange,
  onBack,
  onSubmit,
  isAddMode = false,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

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
      <Header
        title={isAddMode ? 'Add Address' : 'Update Address'}
        onBack={onBack}
      />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.scrollContent,
          { paddingBottom: insets.bottom + paddingTokens['2xl'] },
        ]}
      >
        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Company Name"
            value={values.companyName}
            onChangeText={text => setField('companyName', text)}
            icon={<Profile width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="First Name"
            value={values.firstName}
            onChangeText={text => setField('firstName', text)}
            icon={<Profile width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Last Name"
            value={values.lastName}
            onChangeText={text => setField('lastName', text)}
            icon={<Profile width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Phone Number"
            value={values.phoneNo}
            onChangeText={text => setField('phoneNo', text)}
            keyboardType="phone-pad"
            icon={<PhoneIcon width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Email Address"
            value={values.emailAddress}
            onChangeText={text => setField('emailAddress', text)}
            keyboardType="email-address"
            icon={<Email width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <Dropdown
            placeholder="Country"
            value={values.countryRegion}
            onSelect={value => setField('countryRegion', value)}
            options={COUNTRY_OPTIONS}
            icon={<LocationIcon width={20} height={20} color={ICON_COLOR} />}
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Street Address"
            value={values.streetAddress}
            onChangeText={text => setField('streetAddress', text)}
            icon={<LocationIcon width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Address Line 1"
            value={values.addressLine1}
            onChangeText={text => setField('addressLine1', text)}
            icon={<LocationIcon width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="City"
            value={values.city}
            onChangeText={text => setField('city', text)}
            icon={<CityIcon width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <Dropdown
            placeholder="State"
            value={values.state}
            onSelect={value => setField('state', value)}
            options={STATE_OPTIONS}
            icon={<CityIcon width={20} height={20} color={ICON_COLOR} />}
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.inputWrap}>
          <TextInput
            placeholder="Zip Code"
            value={values.zipPostalCode}
            onChangeText={text => setField('zipPostalCode', text)}
            keyboardType="numeric"
            icon={<LocationIcon width={20} height={20} color={ICON_COLOR} />}
            appearance="filled"
            containerStyle={dynamicStyles.inputContainer}
          />
        </View>

        <View style={dynamicStyles.buttonWrap}>
          <Button
            title="Submit"
            onPress={handleSubmit}
            variant="primarySolid"
            size="large"
            fullWidth
            containerStyle={dynamicStyles.submitBtn}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    inputWrap: {
      marginBottom: margin.xl,
      position: 'relative',
    },
    inputContainer: {
      marginBottom: 0,
    },
    buttonWrap: {
      marginTop: margin.xl,
      alignSelf: 'stretch',
    },
    submitBtn: {
      borderRadius: borderRadius.lg,
    },
  });
