import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const UserProfileIcon2 = ({
  width = 11,
  height = 12,
  color = 'currentColor',
  className = '',
  ...props
}: SvgIconProps): JSX.Element => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 11 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M0.5 0V2.5H0V3.5H1.5V1H9.5V11H1.5V9.5H0.5V12H10.5V0H0.5ZM5.5 3C4.4 3 3.5 3.9 3.5 5C3.5 5.5565 3.7385 6.0585 4.1095 6.422C3.76928 6.65179 3.49036 6.96122 3.297 7.32338C3.10363 7.68554 3.00168 8.08946 3 8.5H4C4 8.10218 4.15804 7.72064 4.43934 7.43934C4.72064 7.15804 5.10218 7 5.5 7C5.89782 7 6.27936 7.15804 6.56066 7.43934C6.84196 7.72064 7 8.10218 7 8.5H8C7.99832 8.08946 7.89637 7.68554 7.703 7.32338C7.50964 6.96122 7.23072 6.65179 6.8905 6.422C7.2615 6.0585 7.5 5.557 7.5 5C7.5 3.9 6.6 3 5.5 3ZM0.5 4V5H0V6H1.5V4H0.5ZM5.5 4C6.0585 4 6.5 4.4415 6.5 5C6.5 5.5585 6.0585 6 5.5 6C4.9415 6 4.5 5.5585 4.5 5C4.5 4.4415 4.9415 4 5.5 4ZM0.5 6.5V7.5H0V8.5H1.5V6.5H0.5Z"
        fill={color}
      />
    </svg>
  );
};
