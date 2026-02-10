import { JSX } from 'react';
import { Path, Svg } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const InvoiceSheetIcon = ({
  width = 20,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 20 24"
    fill="none"
    {...props}
  >
    <Path
      d="M6.66536 17.0026H13.332V15.3359H6.66536V17.0026ZM6.66536 13.6693H13.332V12.0026H6.66536V13.6693ZM4.9987 20.3359C4.54036 20.3359 4.148 20.1727 3.82161 19.8464C3.49523 19.52 3.33203 19.1276 3.33203 18.6693V5.33594C3.33203 4.8776 3.49523 4.48524 3.82161 4.15885C4.148 3.83246 4.54036 3.66927 4.9987 3.66927H11.6654L16.6654 8.66927V18.6693C16.6654 19.1276 16.5022 19.52 16.1758 19.8464C15.8494 20.1727 15.457 20.3359 14.9987 20.3359H4.9987ZM10.832 9.5026V5.33594H4.9987V18.6693H14.9987V9.5026H10.832ZM4.9987 5.33594V9.5026V18.6693V5.33594Z"
      fill={color === 'currentColor' ? '#475569' : color}
    />
  </Svg>
);
