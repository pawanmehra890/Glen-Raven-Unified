import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const CreditCardIcon = ({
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
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <svg
        width="20"
        height="16"
        viewBox="0 0 20 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M-1.99976 -4H22.0002V20H-1.99976V-4Z" fill={color} />
      </svg>
    </svg>
  );
};
