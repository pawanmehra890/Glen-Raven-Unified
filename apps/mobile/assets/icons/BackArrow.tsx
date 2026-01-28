import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const BackArrowIcon = ({
  width = 24,
  height = 24,
  color = 'currentColor',
  ...props
}: SvgIconProps): JSX.Element => (
  <Svg
    width="16"
    height="32"
    viewBox="0 0 16 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      d="M12.7307 8.7743L11.316 7.36097L3.61068 15.0636C3.48648 15.1871 3.38791 15.3338 3.32064 15.4955C3.25338 15.6572 3.21875 15.8305 3.21875 16.0056C3.21875 16.1807 3.25338 16.3541 3.32064 16.5158C3.38791 16.6774 3.48648 16.8242 3.61068 16.9476L11.316 24.6543L12.7294 23.241L5.49735 16.0076L12.7307 8.7743Z"
      fill="#01176A"
    />
  </Svg>
);
