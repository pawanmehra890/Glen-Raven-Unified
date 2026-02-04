import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const SecureIcon = ({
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
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M8.66924 18.5H4.74324C4.02664 18.5 3.33372 18.2434 2.78987 17.7768C2.24602 17.3102 1.88716 16.6643 1.77824 15.956L0.523239 7.804C0.479407 7.51898 0.497728 7.22786 0.576944 6.95059C0.656161 6.67331 0.7944 6.41645 0.982184 6.1976C1.16997 5.97876 1.40286 5.80311 1.66488 5.6827C1.92691 5.56229 2.21187 5.49997 2.50024 5.5H13.8392C14.1276 5.49997 14.4126 5.56229 14.6746 5.6827C14.9366 5.80311 15.1695 5.97876 15.3573 6.1976C15.5451 6.41645 15.6833 6.67331 15.7625 6.95059C15.8417 7.22786 15.8601 7.51898 15.8162 7.804L15.4002 10.504"
        stroke={color}
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.16992 8.5V3.5C5.16992 2.70435 5.48599 1.94129 6.0486 1.37868C6.61121 0.816071 7.37427 0.5 8.16992 0.5C8.96557 0.5 9.72863 0.816071 10.2912 1.37868C10.8539 1.94129 11.1699 2.70435 11.1699 3.5V8.5M12.1699 18.5L17.1699 13.5M17.1699 18.5V18.51M12.1699 13.5V13.51"
        stroke="#2E7CF6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
