import type { ComponentType, CSSProperties } from "react";

export interface FlexCarouselItem {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

export interface FlexCarouselProps {
  items: FlexCarouselItem[];
  preset?: "liquid" | "ribbon" | "vortex" | "arch";
  intro?: "rise" | "bloom" | "spin" | "deal" | "fade" | "none";
  cardHeight?: number;
  initialIndex?: number;
  gap?: number;
  radius?: number;
  fit?: "portrait" | "square" | "landscape" | "natural";
  squeeze?: number;
  focusOnClick?: boolean;
  autoplay?: boolean;
  captions?: boolean;
  captureWheel?: boolean;
  className?: string;
  style?: CSSProperties;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  onReady?: () => void;
  controlRef?: {
    current: {
      step: (delta: number) => void;
      goTo: (index: number) => void;
    } | null;
  };
}

declare const FlexCarousel: ComponentType<FlexCarouselProps>;
export default FlexCarousel;
