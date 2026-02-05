import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const PaperWithTickIcon = ({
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
      viewBox="0 0 24 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M0 12.5V10H10V12.5H0ZM0 7.5V5H15V7.5H0ZM0 2.5V0H15V2.5H0ZM16.6875 16.25L12.25 11.8125L14 10.0625L16.6875 12.6875L22 7.375L23.75 9.1875L16.6875 16.25Z"
        fill={color}
      />
    </svg>
  );
};
