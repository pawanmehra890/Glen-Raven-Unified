import { JSX } from 'react';
import { Svg, Path, Rect, Defs, Pattern, Use, Image } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ShippingMembershipIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg width={width} height={height} viewBox="0 0 18 15" fill="none" {...props}>
    <Rect
      opacity="0.74"
      width="17.4063"
      height="15.009"
      fill="url(#pattern0_4863_4775)"
    />
    <Defs>
      <Pattern
        id="pattern0_4863_4775"
        patternContentUnits="objectBoundingBox"
        width="1"
        height="1"
      >
        <Use
          xlinkHref="#image0_4863_4775"
          transform="scale(0.00598802 0.00694444)"
        />
      </Pattern>
      <Image
        id="image0_4863_4775"
        width="167"
        height="144"
        preserveAspectRatio="none"
      />
    </Defs>
  </Svg>
);
