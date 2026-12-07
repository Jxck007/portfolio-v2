import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { type PointerEvent, useId, useState } from "react";

/** Aceternity Text Hover Effect, adapted for the JXCK palette and footer use. */
export default function TextHoverEffect({ text }: { text: string }) {
  const uid = useId().replace(/:/g, "");
  const gradientId = `jxck-gradient-${uid}`;
  const revealId = `jxck-reveal-${uid}`;
  const maskId = `jxck-mask-${uid}`;
  const reduced = Boolean(useReducedMotion());
  const [active, setActive] = useState(false);
  const x = useMotionValue(150);
  const y = useMotionValue(50);
  const cx = useSpring(x, { stiffness: 280, damping: 36, mass: 0.6 });
  const cy = useSpring(y, { stiffness: 280, damping: 36, mass: 0.6 });

  const moveReveal = (event: PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === "touch") {
      setActive(true);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 300);
    y.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      className={`footer-wordmark${active ? " is-active" : ""}`}
      role="img"
      aria-label={text}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setActive(false);
      }}
      onPointerMove={moveReveal}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--ink)" />
          <stop offset="50%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--ink)" />
        </linearGradient>
        <motion.radialGradient
          id={revealId}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r="68"
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id={maskId}>
          <rect
            x="0"
            y="0"
            width="300"
            height="100"
            fill={`url(#${revealId})`}
          />
        </mask>
      </defs>
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="var(--muted)"
        strokeWidth="0.34"
        fill="transparent"
        className="footer-wordmark__base"
      >
        {text}
      </text>
      <motion.text
        className="footer-wordmark__reveal"
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke={`url(#${gradientId})`}
        strokeWidth="0.34"
        fill="transparent"
        mask={`url(#${maskId})`}
        initial={
          reduced
            ? { strokeDashoffset: 0 }
            : { strokeDashoffset: 1000, strokeDasharray: 1000 }
        }
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: reduced ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.text>
    </svg>
  );
}
