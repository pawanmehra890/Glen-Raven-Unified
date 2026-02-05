import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const DollarInHomeIcon = ({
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
        d="M18.25 15.8103C17.25 14.8873 14.583 14.5803 14.583 16.4263C14.583 18.2723 18.25 17.3493 18.25 19.1943C18.25 21.0393 15.25 21.0403 14.25 19.8093M16.25 20.6663V21.9643M16.25 15.0773V13.9643M6.25 13.9643L15.982 9.09834C16.0652 9.05679 16.157 9.03516 16.25 9.03516C16.343 9.03516 16.4348 9.05679 16.518 9.09834L26.25 13.9643"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.25 16.9648V24.9648C24.25 25.4953 24.0393 26.004 23.6642 26.3791C23.2891 26.7541 22.7804 26.9648 22.25 26.9648H10.25C9.71957 26.9648 9.21086 26.7541 8.83579 26.3791C8.46071 26.004 8.25 25.4953 8.25 24.9648V16.9648"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
