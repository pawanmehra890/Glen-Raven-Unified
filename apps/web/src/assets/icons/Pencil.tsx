import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

const PencilIcon = ({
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
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >


      <path d="M2 10V8.74001L8.59 2.14401C8.64167 2.09834 8.69833 2.06301 8.76 2.03801C8.82167 2.01301 8.88617 2.00034 8.9535 2.00001C9.02083 1.99967 9.08583 2.01034 9.1485 2.03201C9.21183 2.05301 9.27017 2.09101 9.3235 2.14601L9.857 2.68301C9.912 2.73601 9.94967 2.79434 9.97 2.85801C9.99 2.92134 10 2.98467 10 3.04801C10 3.11601 9.98867 3.18101 9.966 3.24301C9.943 3.30467 9.90667 3.36117 9.857 3.41251L3.2595 10H2ZM8.752 3.79451L9.5 3.05551L8.9445 2.50001L8.206 3.24801L8.752 3.79451Z" fill={color} />

    </svg>
  );
};

export default PencilIcon;
