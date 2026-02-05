import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const LocationIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="22"
    height="22"
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M3.75 13.0364C1.89864 13.8531 0.75 14.9912 0.75 16.25C0.75 18.7353 5.22715 20.75 10.75 20.75C16.2728 20.75 20.75 18.7353 20.75 16.25C20.75 14.9912 19.6014 13.8531 17.75 13.0364M16.75 6.75C16.75 10.8137 12.25 12.75 10.75 15.75C9.25 12.75 4.75 10.8137 4.75 6.75C4.75 3.43629 7.43629 0.75 10.75 0.75C14.0637 0.75 16.75 3.43629 16.75 6.75ZM11.75 6.75C11.75 7.30228 11.3023 7.75 10.75 7.75C10.1977 7.75 9.75 7.30228 9.75 6.75C9.75 6.19772 10.1977 5.75 10.75 5.75C11.3023 5.75 11.75 6.19772 11.75 6.75Z"
      stroke="black"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
