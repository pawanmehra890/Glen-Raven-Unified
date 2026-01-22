import { Svg, Path } from '../components/shared/Svg';

interface IconProps {
  size?: number | string;
  color?: string;
}

export const HomeIcon = ({ size = 24, color = "currentColor" }: IconProps) => (
  <Svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <Path d="M9 22V12h6v10" />
  </Svg>
);
