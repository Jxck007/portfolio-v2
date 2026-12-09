import type { ReactElement } from "react";

interface FolderProps {
  children?: ReactElement[];
  label?: string;
  mode?: "flap" | "book";
  variant?: "solid" | "glass" | "matte";
  color?: string;
  paperColor?: string;
  tabPosition?: "left" | "center" | "right";
  layout?: "spread" | "stack" | "row";
  size?: number;
  onItemClick?: (item: unknown, index: number) => void;
  draggable?: boolean;
  zoomOnClick?: boolean;
  peek?: boolean;
  intro?: boolean;
  tilt?: number;
  bounce?: number;
  speed?: number;
  theme?: "dark" | "light";
}

export default function Folder(props: FolderProps): ReactElement;
