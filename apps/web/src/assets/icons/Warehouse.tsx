import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

const WarehouseIcon = ({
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
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M11 6.5H13M10.448 2.984L4.948 5.299C3.761 5.799 3.168 6.049 2.834 6.552C2.5 7.055 2.5 7.698 2.5 8.986V21.5H5.5V11.5C5.5 10.557 5.5 10.086 5.793 9.793C6.086 9.5 6.557 9.5 7.5 9.5H16.5C17.443 9.5 17.914 9.5 18.207 9.793C18.5 10.086 18.5 10.557 18.5 11.5V21.5H21.5V8.986C21.5 7.698 21.5 7.054 21.166 6.552C20.832 6.05 20.239 5.799 19.052 5.299L13.552 2.984C12.787 2.66 12.404 2.5 12 2.5C11.596 2.5 11.213 2.661 10.448 2.984Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 15.5H11C10.057 15.5 9.586 15.5 9.293 15.793C9 16.086 9 16.557 9 17.5V19.5C9 20.443 9 20.914 9.293 21.207C9.586 21.5 10.057 21.5 11 21.5H13C13.943 21.5 14.414 21.5 14.707 21.207C15 20.914 15 20.443 15 19.5V17.5C15 16.557 15 16.086 14.707 15.793C14.414 15.5 13.943 15.5 13 15.5Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default WarehouseIcon;
