import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const DownloadCatalogIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M7.77778 11.6658L2.91667 6.80469L4.27778 5.39497L6.80556 7.92274V-0.000867844H8.75V7.92274L11.2778 5.39497L12.6389 6.80469L7.77778 11.6658ZM1.94444 15.5547C1.40972 15.5547 0.951968 15.3643 0.571181 14.9835C0.190394 14.6027 0 14.145 0 13.6102V10.6936H1.94444V13.6102H13.6111V10.6936H15.5556V13.6102C15.5556 14.145 15.3652 14.6027 14.9844 14.9835C14.6036 15.3643 14.1458 15.5547 13.6111 15.5547H1.94444Z"
      fill="#18181B"
    />
  </Svg>
);
