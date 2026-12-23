import { PROJECTS } from "../constants";
import { RiArrowRightUpLine } from "@remixicon/react";
import Reveal from "./Reveal";

/**
 * Campos que lee cada entrada de PROJECTS (todos opcionales salvo id y title):
 *  - imgFit:    "wide" (default) | "phone" | "square"
 *  - family:    p. ej. "Yadra"  → etiqueta de familia sobre el título
 *  - kind:      p. ej. "Train"  → se muestra como "Yadra / Train"
 *  - images:    [a, b] → hasta dos capturas lado a lado (solo en "square"); si no, usa imgSrc
 *  - meta:      texto a la derecha del título (default: "Project 01", según el orden)
 *  - link:      si no hay, no se muestra el enlace
 *  - linkLabel: texto del enlace (default: "View on GitHub")
 *  - techStack: si no hay, no se muestra la línea de tecnologías
 */
const Projects = () => {
  return (
    <section className="section" id="projects" style={{ paddingBottom: 0 }}>
      <div className="wrap split">
        <Reveal>
          <h2 className="h2">Featured projects</h2>
        </Reveal>

        <div className="rows">
          {PROJECTS.map((project, i) => {
            const fit = project.imgFit === "phone" || project.imgFit === "square" ? project.imgFit : "wide";
            const number = String(i + 1).padStart(2, "0");
            const images = (project.images ?? (project.imgSrc ? [project.imgSrc] : [])).slice(0, fit === "square" ? 2 : 1);

            return (
              <Reveal
                as="article"
                key={project.id ?? project.title}
                className={`row ${fit === "square" ? "has-square" : ""}`}
                delay={i * 60}
              >
                {images.length > 0 && (
                  <div className={`project-media is-${fit} ${images.length > 1 ? "is-pair" : ""}`}>
                    {images.map((src, k) => (
                      <img key={k} src={src} alt={`${project.title} ${images.length > 1 ? k + 1 : ""}`.trim()} loading="lazy" />
                    ))}
                  </div>
                )}

                <div className="row-body">
                  {project.family && (
                    <p className="row-family">
                      {project.family}
                      {project.kind && <span> / {project.kind}</span>}
                    </p>
                  )}

                  <div className="row-head">
                    <h3 className="row-title">{project.title}</h3>
                    <span className="row-meta">{project.meta ?? `Project ${number}`}</span>
                  </div>

                  <p className="body-serif row-desc">{project.description}</p>

                  {project.techStack?.length > 0 && (
                    <p className="row-tags">{project.techStack.join(" · ")}</p>
                  )}

                  {project.link && (
                    <div className="row-foot">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow"
                      >
                        {project.linkLabel ?? "View on GitHub"}
                        <RiArrowRightUpLine className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
