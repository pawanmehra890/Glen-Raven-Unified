import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const CheckIcon2 = ({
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
      viewBox="0 0 8 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M2.5875 6.475L0 3.8875L1.17917 2.70833L2.5875 4.12083L6.70417 0L7.88333 1.17917L2.5875 6.475Z"
        fill={color}
      />
    </svg>
  );
};
