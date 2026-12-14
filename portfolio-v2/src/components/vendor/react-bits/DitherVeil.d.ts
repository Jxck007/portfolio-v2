import type { CSSProperties, ReactElement } from "react";

export interface DitherVeilProps {
  src: string;
  cutout?: boolean;
  tonalPaper?: boolean;
  grainColor?: string;
  grainDensity?: number;
  roundGrain?: boolean;
  fit?: "contain" | "cover";
  pattern?: "bayer" | "noise" | "atkinson" | "floyd" | "lines";
  palette?: "duotone" | "rgb";
  pixelSize?: number;
  levels?: number;
  inkColor?: string;
  paperColor?: string;
  contrast?: number;
  brightness?: number;
  revealRadius?: number;
  softness?: number;
  linger?: number;
  rimColor?: string;
  rim?: number;
  reverse?: boolean;
  wander?: boolean;
  clickBurst?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function DitherVeil(props: DitherVeilProps): ReactElement;
