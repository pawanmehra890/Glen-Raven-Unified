import { SVGProps } from 'react';

export const Svg = (props: SVGProps<SVGSVGElement>) => <svg {...props} />;

export const Path = (props: SVGProps<SVGPathElement>) => <path {...props} />;

export const Rect = (props: SVGProps<SVGRectElement>) => <rect {...props} />;

export const Circle = (props: SVGProps<SVGCircleElement>) => <circle {...props} />;

export const G = (props: SVGProps<SVGGElement>) => <g {...props} />;
