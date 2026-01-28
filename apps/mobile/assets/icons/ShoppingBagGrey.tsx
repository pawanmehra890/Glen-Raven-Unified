import { JSX } from 'react';
import { Svg, Path, Rect } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const SHoppingBagGreyIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Rect width="24" height="24" fill="white" />
    <Path
      d="M20.1768 12.511C19.8268 9.509 19.3138 7.258 18.8388 5.659C18.4498 4.347 18.2548 3.691 17.4568 3.096C16.6588 2.501 15.8428 2.5 14.2108 2.5H8.78978C7.15778 2.5 6.34178 2.5 5.54378 3.096C4.74578 3.691 4.55078 4.347 4.16178 5.659C3.68678 7.258 3.17478 9.509 2.82478 12.511C2.41178 16.05 2.20478 17.819 3.39778 19.159C4.59078 20.5 6.52378 20.5 10.3918 20.5H12.6078"
      stroke="#A0A4A8"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <Path
      d="M8.5 6.5C8.5 7.29565 8.81607 8.05871 9.37868 8.62132C9.94129 9.18393 10.7044 9.5 11.5 9.5C12.2956 9.5 13.0587 9.18393 13.6213 8.62132C14.1839 8.05871 14.5 7.29565 14.5 6.5M15.5 18.5H21.5M18.5 21.5V15.5"
      stroke="#A0A4A8"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
