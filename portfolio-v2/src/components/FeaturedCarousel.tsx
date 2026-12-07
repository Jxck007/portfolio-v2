import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";
import FlexCarousel from "./vendor/FlexCarousel.jsx";

type FeaturedProject = Project;

export default function FeaturedCarousel({
  projects,
}: {
  projects: FeaturedProject[];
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

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "140px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setPainted(false);
      return;
    }
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
    });
    if (!context) {
      setWebgl(false);
      return;
    }
    context.getExtension("WEBGL_lose_context")?.loseContext();
    setWebgl(true);
    return () => setPainted(false);
  }, [inView]);

  return (
    <div className="work-carousel" ref={host}>
      <div className={`work-carousel__visual${painted ? " is-painted" : ""}`}>
        {selected && (
          <img
            className="work-carousel__fallback"
            src={selected.image}
            alt=""
            aria-hidden="true"
            width="1440"
            height="900"
          />
        )}
        {inView && webgl && (
          <FlexCarousel
            items={projects.map((project) => ({
              src: project.image,
              alt: project.imageAlt,
              title: project.title,
              subtitle: project.kind,
            }))}
            preset="liquid"
            intro="rise"
            fit="landscape"
            initialIndex={active}
            cardHeight={0.55}
            gap={16}
            radius={2}
            squeeze={0.2}
            focusOnClick
            captions
            autoplay={false}
            captureWheel={false}
            className="work-carousel__canvas"
            onChange={(index) => setActive(index)}
            onReady={() => setPainted(true)}
            controlRef={engine}
          />
        )}
      </div>
      <div
        className="work-carousel__info"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="work-carousel__kind">{selected?.kind}</p>
        <h3>{selected?.title}</h3>
        <p>{selected?.summary}</p>
        <p className="work-carousel__tags">{selected?.tags}</p>
        <div className="work-carousel__links">
          <a href={`/work/${selected?.slug}/`}>Read the case study</a>
          <a href={selected?.url} target="_blank" rel="noreferrer">
            Repository
          </a>
          {selected?.liveUrl && (
            <a href={selected.liveUrl} target="_blank" rel="noreferrer">
              Live project
            </a>
          )}
        </div>
        <div className="work-carousel__controls">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => {
              const next = (active + projects.length - 1) % projects.length;
              setActive(next);
              engine.current?.goTo(next);
            }}
          >
            ←
          </button>
          <span>
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => {
              const next = (active + 1) % projects.length;
              setActive(next);
              engine.current?.goTo(next);
            }}
          >
            →
          </button>
        </div>
        {!webgl && (
          <p className="work-carousel__fallback-note">
            Static project preview. Use the project links to explore each build.
          </p>
        )}
      </div>
      <nav
        className="work-carousel__semantic"
        aria-label="Featured project case studies"
      >
        {projects.map((project, index) => (
          <a
            key={project.slug}
            aria-current={index === active ? "true" : undefined}
            href={`/work/${project.slug}/`}
          >
            {project.title}
          </a>
        ))}
      </nav>
    </div>
  );
}
