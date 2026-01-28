import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const TermConditionIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="25"
    height="28"
    viewBox="0 0 25 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M4.23242 22.75V20.8056H15.8991V22.75H4.23242ZM9.72548 18.0347L4.23242 12.5417L6.27409 10.4514L11.8158 15.9444L9.72548 18.0347ZM15.8991 11.8611L10.406 6.31944L12.4963 4.27778L17.9894 9.77083L15.8991 11.8611ZM20.3713 21.7778L7.68381 9.09028L9.04492 7.72917L21.7324 20.4167L20.3713 21.7778Z"
      fill="#18181B"
    />
  </Svg>
);
