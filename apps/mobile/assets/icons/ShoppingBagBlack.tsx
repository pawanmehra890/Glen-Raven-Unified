import { JSX } from 'react';
import { Svg, Path, Defs, Use, Rect } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ShoppingBagBlackIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="21"
    height="21"
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M18.4258 10.761C18.0758 7.759 17.5628 5.508 17.0878 3.909C16.6988 2.597 16.5038 1.941 15.7058 1.346C14.9078 0.751 14.0918 0.75 12.4598 0.75H7.03881C5.40681 0.75 4.59081 0.75 3.79281 1.346C2.99481 1.941 2.79981 2.597 2.41081 3.909C1.93581 5.508 1.42381 7.759 1.07381 10.761C0.660806 14.3 0.453806 16.069 1.64681 17.409C2.83981 18.75 4.77281 18.75 8.64081 18.75H10.8568"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <Path
      d="M6.74902 4.75C6.74902 5.54565 7.06509 6.30871 7.6277 6.87132C8.19031 7.43393 8.95337 7.75 9.74902 7.75C10.5447 7.75 11.3077 7.43393 11.8703 6.87132C12.433 6.30871 12.749 5.54565 12.749 4.75M13.749 16.75H19.749M16.749 19.75V13.75"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
