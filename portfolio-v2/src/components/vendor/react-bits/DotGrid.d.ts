import type { ComponentType } from "react";

declare const DotGrid: ComponentType<{
  baseColor?: string;
  activeColor?: string;
  dotSize?: number;
  gap?: number;
  proximity?: number;
  strength?: number;
  tension?: number;
  swell?: number;
  stretch?: number;
  glow?: number;
  fade?: number;
  opacity?: number;
  intro?: boolean;
  clickShock?: boolean;
  dpr?: number;
}>;

export default DotGrid;
