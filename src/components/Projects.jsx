import { useRef } from "react";
import { PROJECTS } from "../constants";
import { RiGithubFill, RiExternalLinkLine, RiArrowRightLine } from "@remixicon/react";

const Projects = () => {
  const projectsRef = useRef(null);

  return (
    <section className="py-24 relative" id="projects" ref={projectsRef}>
      {/* Subtle ambient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-gray-400 mb-5">
            Portfolio
          </p>
          <h2 className="text-4xl font-bold text-white mb-5 lg:text-5xl tracking-tight">
            Featured Projects
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {PROJECTS.map((project) => {
            const isPhone = project.imgFit === "phone";

            return (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-500
                          hover:-translate-y-1 hover:shadow-2xl ${isPhone ? "flex flex-row" : ""}`}
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              onMouseEnter={e => {
  e.currentTarget.style.borderColor = `${project.accentColor}80`;
  e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${project.accentColor}26`;
}}
onMouseLeave={e => {
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
  e.currentTarget.style.boxShadow = "none";
}}
              >
                {/* Accent line at top */}
           <div
  className="absolute top-0 left-0 right-0 h-px z-10 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
  style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)` }}
/>
                {isPhone ? (
                  <>
                  {/* Phone image column */}
<div className="relative w-[38%] min-w-[140px] max-w-[190px] shrink-0 overflow-hidden bg-black/20">
  <img
    src={project.imgSrc}
    alt={project.title}
    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
  />
  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a141e]/30" />

  {/* Hover overlay */}
  <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm
              opacity-0 transition-opacity duration-400 group-hover:opacity-100"
  >
    <RiExternalLinkLine className="h-5 w-5 text-white/80" />
  </a>
</div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1 min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">
                        Project {String(project.id).padStart(2, "0")}
                      </p>

                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-gray-200 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-gray-300 leading-relaxed mb-5">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 text-[11px] font-medium rounded-md"
                            style={{
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              color: "#fafafa",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="h-px bg-white/5 mb-4 mt-auto" />

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group/link"
                      >
                        <RiGithubFill className="h-4 w-4" />
                        <span className="text-xs font-medium">View on GitHub</span>
                        <RiArrowRightLine className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Code screenshot image */}
                    <div className="relative overflow-hidden h-52">
                      <img
                        src={project.imgSrc}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a141e]/70 via-[#0a141e]/10 to-transparent" />

                      {/* Hover overlay */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center gap-3 bg-black/50 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        <span className="text-sm font-semibold text-white tracking-wide">View Project</span>
                        <RiExternalLinkLine className="h-4 w-4 text-white/70" />
                      </a>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">
                        Project {String(project.id).padStart(2, "0")}
                      </p>

                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-gray-200 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-gray-300 leading-relaxed mb-5">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 text-[11px] font-medium rounded-md"
                            style={{
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              color: "#fafafa",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="h-px bg-white/5 mb-4" />

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group/link"
                      >
                        <RiGithubFill className="h-4 w-4" />
                        <span className="text-xs font-medium">View on GitHub</span>
                        <RiArrowRightLine className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;