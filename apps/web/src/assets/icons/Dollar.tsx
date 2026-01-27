import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

export const DollarIcon = ({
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
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M5.5625 10.0625H8.375C8.99375 10.0625 9.5 9.55625 9.5 8.9375C9.5 8.31875 8.99375 7.8125 8.375 7.8125H7.25C6.63125 7.8125 6.125 7.30625 6.125 6.6875C6.125 6.06875 6.63125 5.5625 7.25 5.5625H10.0625M7.8125 3.875V5.18787M7.8125 9.5V11.75M15.125 7.8125C15.125 9.7519 14.3546 11.6119 12.9832 12.9832C11.6119 14.3546 9.7519 15.125 7.8125 15.125C5.8731 15.125 4.01314 14.3546 2.64178 12.9832C1.27042 11.6119 0.5 9.7519 0.5 7.8125C0.5 5.8731 1.27042 4.01314 2.64178 2.64178C4.01314 1.27042 5.8731 0.5 7.8125 0.5C9.7519 0.5 11.6119 1.27042 12.9832 2.64178C14.3546 4.01314 15.125 5.8731 15.125 7.8125Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinejoin="round"
      />
    </svg>
  );
};
