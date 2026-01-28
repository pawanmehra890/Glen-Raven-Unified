import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ArrowForwardIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="8"
    height="12"
    viewBox="0 0 8 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M4.47222 5.83464L0 1.36241L1.36111 0.00130177L7.19444 5.83464L1.36111 11.668L0 10.3069L4.47222 5.83464Z"
      fill="#71717A"
    />
  </Svg>
);
