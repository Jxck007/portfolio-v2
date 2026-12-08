import type { CSSProperties, ReactNode } from "react";

type Logo = { title: string; alt: string; src: string; icon: string };

export default function LogoLoop(props: {
  logos: Logo[];
  renderItem?: (logo: Logo, key: string) => ReactNode;
  onLogoReveal?: (title: string, source: "hover" | "focus" | "select") => void;
  paused?: boolean;
  layout?: "line";
  direction: "left" | "right";
  speed: number;
  logoHeight: number;
  gap: number;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  magnify?: number;
  muted?: number;
  draggable?: boolean;
  intro?: boolean;
  className?: string;
  ariaLabel: string;
  style?: CSSProperties;
}): ReactNode;
