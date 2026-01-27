import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

export const ArrowDownIcon = ({
  width = 24,
  height = 24,
  color = "currentColor",
  className = "",
  ...props
}: SvgIconProps): JSX.Element => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 17 17 "
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M5.375 3.15163L8.02662 0.5L10.6783 3.15163L8.027 5.80325L5.375 3.15163ZM10.25 8.02662L12.9016 5.375L15.5532 8.02662L12.902 10.6782L10.25 8.02662ZM0.5 8.02662L3.15163 5.375L5.80325 8.02662L3.152 10.6782L0.5 8.02662ZM5.375 12.9016L8.02662 10.25L10.6783 12.9016L8.027 15.5532L5.375 12.9016Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
