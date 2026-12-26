import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaFigma, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects, allTechnologies } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.tech.includes(filter));

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-[#D0E2F7]/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl sm:text-5xl font-bold text-[#07172B]">
            My <span className="text-[#1D4ED8]">Projects</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {allTechnologies.map((tech) => {
            const active = filter === tech;
            return (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? "bg-[#07172B] text-white border-[#07172B]"
                    : "bg-white text-[#4B678A] border-[#D0E2F7] hover:border-[#2563EB] hover:text-[#1D4ED8]"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, idx) => {
          const hasLive = project.live && project.live !== "#";
          const hasGithub = project.github && project.github !== "#";
          const hasFigma = project.figma && project.figma !== "#";
          const hasAnyLink = hasLive || hasGithub || hasFigma;

          return (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group bg-white rounded-2xl border border-[#D0E2F7] hover:border-[#2563EB]/60 shadow-[0_10px_30px_-14px_rgba(7,23,43,0.10)] hover:shadow-[0_18px_40px_-14px_rgba(29,78,216,0.18)] transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-[#E8F1FB] overflow-hidden border-b border-[#D0E2F7]">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[#E8F1FB] text-[#1D4ED8]">
                      {project.title}
                    </span>
                    {project.status === "In Progress" && (
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-blue-100 text-[#0F2744]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#07172B] group-hover:text-[#1D4ED8] transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B678A] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium bg-[#F4F8FD] text-[#1E3A5F] border border-[#D0E2F7] rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="pt-3 border-t border-[#E8F1FB] flex flex-wrap items-center gap-4">
                    {hasLive && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#07172B] transition-colors"
                      >
                        <FaExternalLinkAlt size={12} />
                        <span>Live View</span>
                      </a>
                    )}
                    {hasGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#07172B] transition-colors"
                      >
                        <FaGithub size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {hasFigma && (
                      <a
                        href={project.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#07172B] transition-colors"
                      >
                        <FaFigma size={14} />
                        <span>Figma</span>
                      </a>
                    )}
                    {!hasAnyLink && (
                      <span className="text-xs font-mono text-[#5B7699]">
                        Academic / Internal Showcase
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Motion.article>
          );
        })}
      </div>
    </section>
  );
}
