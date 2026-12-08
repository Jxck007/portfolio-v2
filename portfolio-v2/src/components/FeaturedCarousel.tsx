import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";
import FlexCarousel from "./vendor/FlexCarousel.jsx";

export default function FeaturedCarousel({
  projects,
}: {
  projects: Project[];
}) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<{
    step: (delta: number) => void;
    goTo: (index: number) => void;
  } | null>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [painted, setPainted] = useState(false);
  const selected = projects[active] ?? projects[0];
  const markPainted = () => {
    if (
      window.matchMedia("(min-width: 701px)").matches &&
      host.current?.querySelector("canvas")
    )
      setPainted(true);
  };

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const media = window.matchMedia("(min-width: 701px)");
    const updateRenderer = () => {
      if (!media.matches) {
        setWebgl(false);
        setPainted(false);
        return;
      }
      const probe = document.createElement("canvas");
      const context = probe.getContext("webgl2", {
        failIfMajorPerformanceCaveat: true,
      });
      setWebgl(Boolean(context));
      setPainted(false);
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    };
    updateRenderer();
    media.addEventListener("change", updateRenderer);
    return () => media.removeEventListener("change", updateRenderer);
  }, [inView]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Rebind listeners when React inserts or removes the renderer canvas.
  useEffect(() => {
    const canvas = host.current?.querySelector("canvas");
    if (!canvas) return;
    const lost = (event: Event) => {
      event.preventDefault();
      setPainted(false);
    };
    const restored = () => requestAnimationFrame(markPainted);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [webgl, inView]);

  const setProject = (index: number) => {
    const next = (index + projects.length) % projects.length;
    setActive(next);
    engine.current?.step(index > active ? 1 : -1);
  };
  const touchStart = useRef<number | null>(null);

  return (
    <div
      className={`featured-projects${painted ? " has-painted" : ""}`}
      ref={host}
    >
      <div
        className="featured-projects__image"
        onPointerDown={(event) => {
          if (!webgl && event.pointerType === "touch")
            touchStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (
            webgl ||
            event.pointerType !== "touch" ||
            touchStart.current === null
          )
            return;
          const delta = event.clientX - touchStart.current;
          if (Math.abs(delta) > 42) setProject(active + (delta < 0 ? 1 : -1));
          touchStart.current = null;
        }}
      >
        {selected && (
          <img
            className="featured-projects__still"
            src={selected.image}
            alt={selected.imageAlt}
            width="1440"
            height="900"
          />
        )}
        {inView && webgl && (
          <FlexCarousel
            items={projects.map((p) => ({
              src: p.image,
              alt: p.imageAlt,
              title: p.title,
              subtitle: "",
            }))}
            preset="liquid"
            intro="rise"
            fit="landscape"
            initialIndex={active}
            cardHeight={0.82}
            gap={12}
            radius={0}
            squeeze={0.04}
            focusOnClick
            captions={false}
            autoplay={false}
            captureWheel={false}
            className="featured-projects__canvas"
            onChange={setActive}
            onReady={markPainted}
            controlRef={engine}
          />
        )}
      </div>
      <div
        className="featured-projects__caption"
        aria-live="polite"
        aria-atomic="true"
      >
        <a href={`/work/${selected?.slug}/`}>
          <span>{selected?.title}</span>
          <span aria-hidden="true">↗</span>
        </a>
        <div className="featured-projects__controls">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => setProject(active - 1)}
          >
            ←
          </button>
          <span>
            {active + 1} / {projects.length}
          </span>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => setProject(active + 1)}
          >
            →
          </button>
        </div>
      </div>
      <nav
        className="featured-projects__semantic visually-hidden"
        aria-label="Featured project case studies"
      >
        {projects.map((p) => (
          <a key={p.slug} href={`/work/${p.slug}/`}>
            {p.title} case study
          </a>
        ))}
      </nav>
    </div>
  );
}
