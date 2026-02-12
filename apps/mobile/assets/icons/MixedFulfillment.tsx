import { JSX } from 'react';
import { Path, Svg } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const MixedFulfillmentIcon = ({
  width = 10,
  height = 11,
  color = '#00012B',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 10 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      d="M4.99643 10.5742L0 6.6881L0.916013 5.99415L4.99643 9.15856L9.07685 5.99415L9.99287 6.6881L4.99643 10.5742ZM4.99643 7.77066L0 3.88455L4.99643 -0.00156498L9.99287 3.88455L4.99643 7.77066ZM4.99643 6.35501L8.1886 3.88455L4.99643 1.41409L1.80427 3.88455L4.99643 6.35501Z"
      fill={color}
    />
  </Svg>
);

export default MixedFulfillmentIcon;
