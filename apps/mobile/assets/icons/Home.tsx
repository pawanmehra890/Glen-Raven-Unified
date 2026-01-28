import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const HomeIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="22"
    height="20"
    viewBox="0 0 22 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M0.75 5.67918L10.482 0.81318C10.5652 0.771629 10.657 0.75 10.75 0.75C10.843 0.75 10.9348 0.771629 11.018 0.81318L20.75 5.67918M18.75 8.67918V16.6792C18.75 17.2096 18.5393 17.7183 18.1642 18.0934C17.7891 18.4685 17.2804 18.6792 16.75 18.6792H4.75C4.21957 18.6792 3.71086 18.4685 3.33579 18.0934C2.96071 17.7183 2.75 17.2096 2.75 16.6792V8.67918"
      stroke="white"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
