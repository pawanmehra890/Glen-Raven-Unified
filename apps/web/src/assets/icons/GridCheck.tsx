import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const GridCheckIcon = ({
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
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M7.49996 4.99992H16.6666M3.16663 4.83325L3.83329 5.49992L5.49996 3.83325M3.16663 9.83325L3.83329 10.4999L5.49996 8.83325M3.16663 14.8333L3.83329 15.4999L5.49996 13.8333M7.49996 9.99992H16.6666M7.49996 14.9999H16.6666"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
