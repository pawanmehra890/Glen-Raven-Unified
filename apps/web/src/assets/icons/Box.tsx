import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const BoxIcon = ({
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
      viewBox="0 0 30 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M6.25 30.5C5.5625 30.5 4.97396 30.2552 4.48438 29.7656C3.99479 29.276 3.75 28.6875 3.75 28V13.9062C3.375 13.6771 3.07292 13.3802 2.84375 13.0156C2.61458 12.651 2.5 12.2292 2.5 11.75V8C2.5 7.3125 2.74479 6.72396 3.23438 6.23438C3.72396 5.74479 4.3125 5.5 5 5.5H25C25.6875 5.5 26.276 5.74479 26.7656 6.23438C27.2552 6.72396 27.5 7.3125 27.5 8V11.75C27.5 12.2292 27.3854 12.651 27.1562 13.0156C26.9271 13.3802 26.625 13.6771 26.25 13.9062V28C26.25 28.6875 26.0052 29.276 25.5156 29.7656C25.026 30.2552 24.4375 30.5 23.75 30.5H6.25ZM6.25 14.25V28H23.75V14.25H6.25ZM5 11.75H25V8H5V11.75ZM11.25 20.5H18.75V18H11.25V20.5Z"
        fill={color}
      />
    </svg>
  );
};
