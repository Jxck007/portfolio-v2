import { type PointerEvent, useEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";
import "../styles/featured-projects.css";

type Drag = {
  id: number;
  x: number;
  y: number;
};

export default function FeaturedCarousel({
  projects,
}: {
  projects: Project[];
}) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const panels = useRef<Array<HTMLDetailsElement | null>>([]);
  const drag = useRef<Drag | null>(null);
  const suppressClickUntil = useRef(0);
  const activeProject = projects[active];

  useEffect(() => setReady(true), []);

  const select = (delta: number) => {
    if (projects.length < 2) return;
    const panel = panels.current[active];
    if (panel) panel.open = false;
    setActive((active + delta + projects.length) % projects.length);
  };

  const close = (panel: HTMLDetailsElement | null) => {
    if (!panel?.open) return;
    panel.open = false;
    panel.querySelector("summary")?.focus();
  };

  const beginDrag = (event: PointerEvent<HTMLElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClickUntil.current = 0;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const finishDrag = (event: PointerEvent<HTMLElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      suppressClickUntil.current = performance.now() + 450;
      select(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div className="project-gallery" data-enhanced={ready || undefined}>
      <div className="project-gallery__sequence">
        {projects.map((project, index) => (
          <details
            className="project-gallery__project"
            key={project.slug}
            hidden={ready && index !== active}
            ref={(node) => {
              panels.current[index] = node;
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && event.currentTarget.open) {
                event.preventDefault();
                event.stopPropagation();
                close(event.currentTarget);
              }
            }}
          >
            {/* biome-ignore lint/a11y/noStaticElementInteractions: Summary is a native disclosure control. */}
            <summary
              className="project-gallery__trigger"
              aria-label={`View project details: ${project.title}`}
              onPointerDown={beginDrag}
              onPointerUp={finishDrag}
              onPointerCancel={() => {
                drag.current = null;
              }}
              onClick={(event) => {
                if (
                  event.detail > 0 &&
                  performance.now() < suppressClickUntil.current
                ) {
                  event.preventDefault();
                }
              }}
            >
              <img
                className="project-gallery__shot"
                src={project.image}
                alt={project.imageAlt}
                width={project.imageSize?.width ?? 1280}
                height={project.imageSize?.height ?? 800}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </summary>
            <div className="project-gallery__details">
              <div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <p className="project-gallery__stack">{project.tags}</p>
              </div>
              <div className="project-gallery__actions">
                {project.liveUrl ? (
                  <a href={project.liveUrl}>Live project</a>
                ) : null}
                <a href={project.url}>GitHub</a>
                <a href={`/work/${project.slug}/`}>Technical case study</a>
                {ready ? (
                  <button
                    type="button"
                    onClick={() => close(panels.current[index])}
                  >
                    Close project details
                  </button>
                ) : null}
              </div>
            </div>
          </details>
        ))}
      </div>
      {ready && projects.length > 1 && (
        <div className="project-gallery__controls">
          <span aria-live="polite" aria-atomic="true">
            <span className="visually-hidden">{activeProject?.title}: </span>
            {active + 1} / {projects.length}
          </span>
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => select(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => select(1)}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
