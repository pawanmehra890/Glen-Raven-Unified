import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const LogOutIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M1.94444 17.5C1.40972 17.5 0.951968 17.3096 0.571181 16.9288C0.190394 16.548 0 16.0903 0 15.5556V1.94444C0 1.40972 0.190394 0.951967 0.571181 0.57118C0.951968 0.190393 1.40972 0 1.94444 0H8.75V1.94444H1.94444V15.5556H8.75V17.5H1.94444ZM12.6389 13.6111L11.3021 12.2014L13.7812 9.72222H5.83333V7.77778H13.7812L11.3021 5.29861L12.6389 3.88889L17.5 8.75L12.6389 13.6111Z"
      fill="#D31145"
    />
  </Svg>
);
