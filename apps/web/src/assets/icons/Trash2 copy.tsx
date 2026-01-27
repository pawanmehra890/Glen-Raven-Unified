import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

const Trash2Icon = ({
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
      viewBox="0 0 9 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >

      <path d="M0.583333 9.19917V1.0325H0V0.449167H2.33333V0H5.83333V0.449167H8.16667V1.0325H7.58333V9.19917H0.583333ZM1.16667 8.61583H7V1.0325H1.16667V8.61583ZM2.80467 7.44917H3.388V2.19917H2.80467V7.44917ZM4.77867 7.44917H5.362V2.19917H4.77867V7.44917Z" fill={color} />

    </svg>
  );
};

export default Trash2Icon;
