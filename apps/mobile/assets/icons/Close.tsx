import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const CloseIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M0.75 10.75L10.75 0.75M0.75 0.75L10.75 10.75"
      stroke="#3C4268"
      stroke-width="1.5"
      stroke-linecap="round"
    />
  </Svg>
);
