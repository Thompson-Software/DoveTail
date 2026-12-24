import type {SVGProps} from 'react';

/** Shared icon props — every icon is a square SVG inheriting currentColor. */
export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px — icons are square. */
  size?: number;
  strokeWidth?: number;
}
