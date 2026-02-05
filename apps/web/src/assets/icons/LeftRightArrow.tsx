import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const LeftRightArrowIcon = ({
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
      viewBox="0 0 25 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M6.25 20L0 13.75L6.25 7.5L8 9.28125L4.78125 12.5H13.75V15H4.78125L8 18.2188L6.25 20ZM18.75 12.5L17 10.7188L20.2188 7.5H11.25V5H20.2188L17 1.78125L18.75 0L25 6.25L18.75 12.5Z"
        fill={color}
      />
    </svg>
  );
};
