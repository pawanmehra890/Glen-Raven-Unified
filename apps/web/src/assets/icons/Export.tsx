import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ExportIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  className = '',
  ...props
}: SvgIconProps): JSX.Element => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M2.83301 8.5C2.83301 10.0029 3.43003 11.4442 4.49274 12.5069C5.55544 13.5696 6.99678 14.1667 8.49967 14.1667C10.0026 14.1667 11.4439 13.5696 12.5066 12.5069C13.5693 11.4442 14.1663 10.0029 14.1663 8.5"
        stroke={color}
        strokeLinecap="round"
      />
      <path
        d="M8.5 9.91683V2.8335M8.5 2.8335L10.625 4.9585M8.5 2.8335L6.375 4.9585"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
