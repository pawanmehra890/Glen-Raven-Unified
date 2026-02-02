import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const RefreshIcon = ({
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
      viewBox="0 0 15 17" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
    

      <path
        d="M12.0283 4.87921C11.4162 4.26408 10.6883 3.77631 9.88657 3.44404C9.08488 3.11178 8.22531 2.94162 7.3575 2.94337C5.60508 2.94337 3.92444 3.63952 2.68529 4.87867C1.44615 6.11781 0.75 7.79846 0.75 9.55087C0.750219 11.304 1.44617 12.9854 2.68503 14.2258C3.92389 15.4662 5.60438 16.1643 7.3575 16.1667C9.11076 16.1643 10.7914 15.4661 12.0303 14.2255C13.2691 12.9849 13.965 11.3033 13.965 9.55004"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
      <path
        d="M11.4244 0.75L12.2161 3.965C12.2859 4.24995 12.2401 4.55095 12.0886 4.80221C11.9371 5.05346 11.6923 5.23453 11.4078 5.30583L8.18359 6.09583"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
