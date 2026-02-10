import { JSX } from 'react';
import { Path, Svg } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const DownloadIcon = ({
  width = 14,
  height = 14,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <Path
      d="M6.66667 9.9987L2.5 5.83203L3.66667 4.6237L5.83333 6.79036V-0.00130272H7.5V6.79036L9.66667 4.6237L10.8333 5.83203L6.66667 9.9987ZM1.66667 13.332C1.20833 13.332 0.815972 13.1688 0.489583 12.8424C0.163194 12.5161 0 12.1237 0 11.6654V9.16536H1.66667V11.6654H11.6667V9.16536H13.3333V11.6654C13.3333 12.1237 13.1701 12.5161 12.8438 12.8424C12.5174 13.1688 12.125 13.332 11.6667 13.332H1.66667Z"
      fill={color === 'currentColor' ? '#475569' : color}
    />
  </Svg>
);
