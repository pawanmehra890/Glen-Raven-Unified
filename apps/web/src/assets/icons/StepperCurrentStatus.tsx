import { JSX } from 'react';
import { SvgIconProps } from '@glen-raven/shared/types';

export const StepperCurrentStatusIcon = ({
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
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect
        width="27.0342"
        height="27.0342"
        rx="13.5171"
        fill={color}
        fillOpacity="0.6"
      />
      <rect
        x="6"
        y="6"
        width="15.0342"
        height="15.0342"
        rx="7.51708"
        fill={color}
      />
    </svg>
  );
};
