import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const ChatWithUsIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M0 19.4453V1.94531C0 1.41059 0.190394 0.952835 0.571181 0.572048C0.951968 0.191261 1.40972 0.000867844 1.94444 0.000867844H17.5C18.0347 0.000867844 18.4925 0.191261 18.8733 0.572048C19.2541 0.952835 19.4444 1.41059 19.4444 1.94531V13.612C19.4444 14.1467 19.2541 14.6045 18.8733 14.9852C18.4925 15.366 18.0347 15.5564 17.5 15.5564H3.88889L0 19.4453ZM3.0625 13.612H17.5V1.94531H1.94444V14.7057L3.0625 13.612Z"
      fill="#18181B"
    />
  </Svg>
);
