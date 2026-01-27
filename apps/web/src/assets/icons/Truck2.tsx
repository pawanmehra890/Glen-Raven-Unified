import { JSX } from "react";
import { SvgIconProps } from "@glen-raven/shared/types";

const Truck2Icon = ({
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
        d="M0 0V1H9.5V8.5H6.422C6.199 7.6405 5.426 7 4.5 7C3.574 7 2.801 7.6405 2.578 8.5H2V6H1V9.5H2.578C2.801 10.3595 3.574 11 4.5 11C5.426 11 6.199 10.3595 6.422 9.5H10.578C10.801 10.3595 11.574 11 12.5 11C13.426 11 14.199 10.3595 14.422 9.5H16V5.422L15.9685 5.3435L14.9685 2.3435L14.86 2H10.5V0H0ZM0.5 2V3H5V2H0.5ZM10.5 3H14.1405L15 5.5625V8.5H14.422C14.199 7.6405 13.426 7 12.5 7C11.574 7 10.801 7.6405 10.578 8.5H10.5V3ZM1 4V5H4V4H1ZM4.5 8C5.0585 8 5.5 8.4415 5.5 9C5.5 9.5585 5.0585 10 4.5 10C3.9415 10 3.5 9.5585 3.5 9C3.5 8.4415 3.9415 8 4.5 8ZM12.5 8C13.0585 8 13.5 8.4415 13.5 9C13.5 9.5585 13.0585 10 12.5 10C11.9415 10 11.5 9.5585 11.5 9C11.5 8.4415 11.9415 8 12.5 8Z"
        fill={color}
      />
    </svg>
  );
};

export default Truck2Icon;
