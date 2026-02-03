import { JSX } from 'react';
import { Svg, Path } from 'react-native-svg';
import { SvgIconProps } from '@glen-raven/shared/types';

export const Email = ({
    width = 24,
    height = 24,
    color = '#000000',
    ...props
}: SvgIconProps): JSX.Element => (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none" {...props as any}>
        <Path
            d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
            fill={color}
        />
    </Svg>
);

export default Email;
