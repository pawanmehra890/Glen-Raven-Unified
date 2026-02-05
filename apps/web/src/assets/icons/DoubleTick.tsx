import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const DoubleTickIcon = ({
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
      viewBox="0 0 12 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M0.5 5.75L3.671 8.2865C3.82521 8.40968 4.02177 8.46711 4.21805 8.44633C4.41432 8.42556 4.5945 8.32824 4.7195 8.1755L11 0.5"
        stroke={color}
        strokeLinecap="round"
      />
    </svg>
  );
};
