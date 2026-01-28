import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const FaceIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M8.75 11.5H9.75V7.5M13.75 7.25V5.75M6.75 14.25C8.25 15.75 11.25 15.75 12.75 14.25M5.75 7.25V5.75M7.15 18.75C4.91 18.75 3.79 18.75 2.934 18.314C2.18139 17.9305 1.56949 17.3186 1.186 16.566C0.75 15.71 0.75 14.59 0.75 12.35M18.75 12.35C18.75 14.59 18.75 15.71 18.314 16.566C17.9305 17.3186 17.3186 17.9305 16.566 18.314C15.71 18.75 14.59 18.75 12.35 18.75M12.35 0.75C14.59 0.75 15.71 0.75 16.566 1.186C17.3186 1.56949 17.9305 2.18139 18.314 2.934C18.75 3.79 18.75 4.91 18.75 7.15M7.15 0.75C4.91 0.75 3.79 0.75 2.934 1.186C2.18139 1.56949 1.56949 2.18139 1.186 2.934C0.75 3.79 0.75 4.91 0.75 7.15"
      stroke="white"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
