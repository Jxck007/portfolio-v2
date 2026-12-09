import {
  type ComponentProps,
  type ComponentType,
  useEffect,
  useRef,
  useState,
} from "react";
import Folder from "./vendor/folder/Folder.jsx";

// The upstream implementation supports a controlled open state.
const ControlledFolder = Folder as ComponentType<
  ComponentProps<typeof Folder> & {
    open: boolean;
    onOpenChange: (open: boolean) => void;
  }
>;

export interface FolderProject {
  title: string;
  detailsId: string;
  type: string;
  image?: string;
}

export default function ProjectFolder({
  projects,
}: {
  projects: FolderProject[];
}) {
  const interactive = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(false);
  const [compact, setCompact] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      setTheme(root.dataset.theme === "light" ? "light" : "dark");
    };
    syncTheme();
    const query = window.matchMedia("(max-width: 670px)");
    const syncSize = () => setCompact(query.matches);
    syncSize();
    query.addEventListener("change", syncSize);
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributeFilter: ["data-theme"] });
    setReady(true);
    return () => {
      query.removeEventListener("change", syncSize);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = interactive.current?.closest<HTMLElement>(".project-folder");
    if (!root) return;
    const open = () => setOpened(true);
    const current =
      root.dataset.caseFolderCurrent ??
      root.closest("[data-case-files]")?.querySelector("details[open]")?.id;
    if (current) {
      root
        .querySelector(`[data-project-id="${current}"]`)
        ?.closest("[data-folder-item]")
        ?.setAttribute("aria-current", "true");
      open();
    }
    root.addEventListener("case-folder-open", open);
    return () => root.removeEventListener("case-folder-open", open);
  }, [ready]);

  if (!ready) return <div className="project-folder__placeholder" />;

  return (
    <div className="project-folder__interactive" ref={interactive}>
      <ControlledFolder
        open={opened}
        onOpenChange={(next) => {
          if (
            !next &&
            interactive.current
              ?.closest("[data-case-files]")
              ?.querySelector("details[open]")
          )
            return;
          setOpened(next);
        }}
        label="Case files"
        mode="flap"
        variant="matte"
        layout="row"
        tabPosition="right"
        color="#ba512d"
        paperColor="#f5eee1"
        size={compact ? 0.74 : 1}
        draggable={false}
        zoomOnClick={false}
        peek={false}
        intro={false}
        tilt={0}
        bounce={0.12}
        speed={1.08}
        theme={theme}
        onItemClick={(_, index) => {
          const project = projects[index];
          const details = project && document.getElementById(project.detailsId);
          if (!(details instanceof HTMLDetailsElement)) return;
          if (details.open) return;
          details.open = true;
          details.querySelector("summary")?.focus({ preventScroll: true });
        }}
      >
        {projects.map((project) => (
          <div
            className="project-folder__page"
            key={project.detailsId}
            data-project-id={project.detailsId}
            data-project-label={`Open project details: ${project.title}`}
          >
            <span>{project.type}</span>
            <strong>{project.title}</strong>
            {project.image ? (
              <img
                src={project.image}
                alt=""
                data-project-visual
                width={640}
                height={300}
              />
            ) : (
              <span className="project-folder__flow" data-project-visual>
                Schedule
                <br />↓ Restore state
                <br />↓ Check seats
                <br />↓ Report
              </span>
            )}
          </div>
        ))}
      </ControlledFolder>
      <span className="project-folder__caption">Explore the case files</span>
    </div>
  );
}
