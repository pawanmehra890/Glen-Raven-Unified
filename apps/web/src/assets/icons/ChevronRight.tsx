import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

const ChevronRightIcon = ({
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
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M7.08331 5.66675L9.91665 8.50008L7.08331 11.3334"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronRightIcon;
