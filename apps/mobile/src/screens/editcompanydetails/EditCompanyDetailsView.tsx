import React from 'react';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  CompanyDetailsIcon,
  LocationIcon,
  Email,
  BoxIcon,
  PoliciesIcon,
} from '@/assets/icons';
import { PhoneIcon, CityIcon } from '@/assets/icons/ProfileIcons';
import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';
import { TextInput } from '@/src/components/ui/TextInput';
import { Dropdown } from '@/src/components/ui/Dropdown';
import type { DropdownOption } from '@/src/components/ui/Dropdown';

import { margin, padding as paddingTokens } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { EditCompanyDetailsFormState } from './index';

const ICON_COLOR = '#000000';

const CITY_OPTIONS: DropdownOption[] = [
  { value: 'San Francisco', label: 'San Francisco' },
  { value: 'New York', label: 'New York' },
  { value: 'Los Angeles', label: 'Los Angeles' },
  { value: 'Chicago', label: 'Chicago' },
  { value: 'Houston', label: 'Houston' },
  { value: 'Phoenix', label: 'Phoenix' },
  { value: 'Philadelphia', label: 'Philadelphia' },
  { value: 'San Antonio', label: 'San Antonio' },
  { value: 'San Diego', label: 'San Diego' },
  { value: 'Dallas', label: 'Dallas' },
];

interface Props {
  form: EditCompanyDetailsFormState;
  onUpdateField: <K extends keyof EditCompanyDetailsFormState>(
    key: K,
    value: EditCompanyDetailsFormState[K]
  ) => void;
  onSaveAndExit: () => void;
}

const INPUT_CONFIG: Array<{
  key: keyof EditCompanyDetailsFormState;
  placeholder: string;
  Icon: React.ComponentType<{
    width?: number;
    height?: number;
    color?: string;
  }>;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  isDropdown?: boolean;
}> = [
  { key: 'companyName', placeholder: 'Company Name', Icon: CompanyDetailsIcon },
  { key: 'account', placeholder: 'Account', Icon: BoxIcon },
  {
    key: 'email',
    placeholder: 'Email Address',
    Icon: Email,
    keyboardType: 'email-address',
  },
  {
    key: 'dayPhone',
    placeholder: 'Phone Number',
    Icon: PhoneIcon,
    keyboardType: 'phone-pad',
  },
  {
    key: 'eveningPhone',
    placeholder: 'Evening Phone',
    Icon: PhoneIcon,
    keyboardType: 'phone-pad',
  },
  {
    key: 'mobileNumber',
    placeholder: 'Mobile Number',
    Icon: PhoneIcon,
    keyboardType: 'phone-pad',
  },
  { key: 'country', placeholder: 'Country', Icon: LocationIcon },
  { key: 'city', placeholder: 'City', Icon: CityIcon, isDropdown: true },
  { key: 'state', placeholder: 'State', Icon: PoliciesIcon },
  {
    key: 'zip',
    placeholder: 'Zip Code',
    Icon: LocationIcon,
    keyboardType: 'numeric',
  },
];

export default function EditCompanyDetailsView({
  form,
  onUpdateField,
  onSaveAndExit,
}: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header
        title="Edit Company Details"
        onBack={() => router.back()}
      />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.scrollContent,
          { paddingBottom: insets.bottom + paddingTokens['2xl'] },
        ]}
      >
        {INPUT_CONFIG.map(
          ({ key, placeholder, Icon, keyboardType, isDropdown }) => {
            const iconNode = (
              <Icon width={20} height={20} color={ICON_COLOR} />
            );
            if (isDropdown) {
              return (
                <View key={key} style={dynamicStyles.inputWrap}>
                  <Dropdown
                    placeholder={placeholder}
                    value={form[key] ?? ''}
                    onSelect={(value) => onUpdateField(key, value)}
                    options={CITY_OPTIONS}
                    icon={iconNode}
                    containerStyle={dynamicStyles.inputContainer}
                  />
                </View>
              );
            }
            return (
              <View key={key} style={dynamicStyles.inputWrap}>
                <TextInput
                  placeholder={placeholder}
                  value={form[key] ?? ''}
                  onChangeText={(text) => onUpdateField(key, text)}
                  keyboardType={keyboardType}
                  icon={iconNode}
                  appearance="filled"
                  containerStyle={dynamicStyles.inputContainer}
                />
              </View>
            );
          }
        )}

        <View style={dynamicStyles.buttonWrap}>
          <Button
            title="Save & Exit"
            onPress={onSaveAndExit}
            variant="primarySolid"
            size="large"
            fullWidth
            containerStyle={dynamicStyles.button}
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
    button: {
      borderRadius: 12,
    },
  });
