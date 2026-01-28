import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const AppPreferenceIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="25"
    height="28"
    viewBox="0 0 25 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M11.0375 22.75V16.9167H12.982V18.8611H20.7598V20.8056H12.982V22.75H11.0375ZM3.25977 20.8056V18.8611H9.0931V20.8056H3.25977ZM7.14865 16.9167V14.9722H3.25977V13.0278H7.14865V11.0833H9.0931V16.9167H7.14865ZM11.0375 14.9722V13.0278H20.7598V14.9722H11.0375ZM14.9264 11.0833V5.25H16.8709V7.19444H20.7598V9.13889H16.8709V11.0833H14.9264ZM3.25977 9.13889V7.19444H12.982V9.13889H3.25977Z"
      fill="#18181B"
    />
  </Svg>
);
