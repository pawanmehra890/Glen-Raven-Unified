import { JSX } from 'react';
import { Svg, Path, Rect } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const Password = ({
  width = 24,
  height = 24,
  color = 'currentColor',
}: SvgIconProps): JSX.Element => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Rect
      x="5"
      y="11"
      width="14"
      height="10"
      rx="2"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
