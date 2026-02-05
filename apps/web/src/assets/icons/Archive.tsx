import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ArchiveIcon = ({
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
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M12.5 4.16666L6.25 12.5V41.6667C6.25 42.7717 6.68899 43.8315 7.47039 44.6129C8.25179 45.3943 9.3116 45.8333 10.4167 45.8333H39.5833C40.6884 45.8333 41.7482 45.3943 42.5296 44.6129C43.311 43.8315 43.75 42.7717 43.75 41.6667V12.5L37.5 4.16666H12.5Z"
        stroke={color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.25 12.5H43.75"
        stroke={color}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M33.3327 20.8333C33.3327 23.0435 32.4547 25.1631 30.8919 26.7259C29.3291 28.2887 27.2095 29.1667 24.9993 29.1667C22.7892 29.1667 20.6696 28.2887 19.1068 26.7259C17.544 25.1631 16.666 23.0435 16.666 20.8333"
        stroke="#D1D5DB"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
