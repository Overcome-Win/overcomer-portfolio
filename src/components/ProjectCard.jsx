import { motion } from "motion/react";

import {
    ArrowUpRight,
    ExternalLink,
    Star,
    ArrowRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({
    project,
    onViewDetails,
    index = 0,
}) {
    const isCompleted = project.status === "Completed";

    return (
        <motion.article
            layout
            initial={{
                opacity: 0,
                y: 30,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: 0.5,
                delay: index * 0.08,
            }}
            whileHover={{
                y: -5,
                transition: {
                    duration: 0.2,
                },
            }}
            className={`
        group relative overflow-hidden
        rounded-3xl border
        border-slate-200 bg-slate-50
        transition-colors duration-300
        hover:border-blue-400
        dark:border-slate-700
        dark:bg-dark
        dark:hover:border-blue-500
        ${project.featured
                    ? "col-span-full p-5 sm:p-8 lg:p-10"
                    : "p-5 sm:p-6"
                }
      `}
        >
            {/* Decorative Glow */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          -top-32 -right-32
          h-72 w-72 rounded-full
          bg-blue-500/5 blur-3xl
        "
            />

            <div
                className={`
          relative grid h-full gap-7
          ${project.featured
                        ? "items-center lg:grid-cols-2 lg:gap-12"
                        : "grid-cols-1"
                    }
        `}
            >
                {/* Project Preview */}
                <ProjectPreview project={project} />

                {/* Project Information */}
                <div className="flex h-full flex-col justify-center">
                    {/* Project Badges */}
                    <div className="mb-5 flex flex-wrap items-center gap-2">
                        {project.featured && (
                            <span
                                className="
                  inline-flex items-center gap-1.5
                  rounded-full border
                  border-blue-200 bg-blue-100
                  px-3 py-1.5 text-xs font-semibold
                  text-blue-700
                  dark:border-blue-900
                  dark:bg-blue-950
                  dark:text-blue-300
                "
                            >
                                <Star size={13} />
                                Featured Project
                            </span>
                        )}

                        <span
                            className={`
                inline-flex items-center gap-2
                rounded-full px-3 py-1.5
                text-xs font-medium
                ${isCompleted
                                    ? `
                      bg-emerald-100 text-emerald-700
                      dark:bg-emerald-950
                      dark:text-emerald-300
                    `
                                    : `
                      bg-amber-100 text-amber-800
                      dark:bg-amber-950
                      dark:text-amber-300
                    `
                                }
              `}
                        >
                            <span
                                className={`
                  h-1.5 w-1.5 rounded-full
                  ${isCompleted
                                        ? "bg-emerald-500"
                                        : "bg-amber-500 motion-safe:animate-pulse"
                                    }
                `}
                            />

                            {project.status}
                        </span>
                    </div>

                    {/* Project Category */}
                    <p
                        className="
              text-xs font-semibold uppercase
              tracking-[0.2em]
              text-primary dark:text-accent
            "
                    >
                        {project.categoryLabel}
                    </p>

                    {/* Project Title */}
                    <h3
                        className={`
              mt-3 font-bold tracking-tight
              text-slate-900 dark:text-white
              ${project.featured
                                ? "text-3xl sm:text-4xl"
                                : "text-2xl"
                            }
            `}
                    >
                        {project.title}
                    </h3>

                    <p
                        className="
              mt-2 text-sm font-medium
              text-slate-500 dark:text-slate-400
            "
                    >
                        {project.subtitle}
                    </p>

                    {/* Project Description */}
                    <p
                        className="
              mt-5 text-base leading-7
              text-slate-600 dark:text-slate-400
            "
                    >
                        {project.description}
                    </p>

                    {/* Technology Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="
                  rounded-lg border
                  border-slate-200
                  bg-white px-3 py-1.5
                  text-xs font-medium
                  text-slate-600
                  transition-colors
                  hover:border-blue-400
                  hover:text-primary
                  dark:border-slate-700
                  dark:bg-slate-900
                  dark:text-slate-300
                  dark:hover:text-accent
                "
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    {/* Project Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        {/* View Details */}
                        <motion.button
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => onViewDetails(project)}
                            aria-haspopup="dialog"
                            className="
                inline-flex items-center gap-2
                rounded-xl bg-primary
                px-5 py-3 text-sm font-semibold
                text-white shadow-lg
                shadow-blue-500/15
                transition-colors hover:bg-blue-700
              "
                        >
                            View Details
                            <ArrowUpRight size={17} />
                        </motion.button>

                        {/* GitHub Link */}
                        {project.github && (
                            <motion.a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                aria-label={`View ${project.title} on GitHub`}
                                className="
                  inline-flex items-center gap-2
                  rounded-xl border
                  border-slate-300 px-5 py-3
                  text-sm font-semibold
                  text-slate-700
                  transition-colors
                  hover:border-primary
                  hover:text-primary
                  dark:border-slate-700
                  dark:text-slate-300
                  dark:hover:border-accent
                  dark:hover:text-accent
                "
                            >
                                <FaGithub size={18} />
                                GitHub
                            </motion.a>
                        )}

                        {/* Live Demo Link */}
                        {project.liveDemo && (
                            <motion.a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="
                  inline-flex items-center gap-2
                  rounded-xl border
                  border-blue-300 px-5 py-3
                  text-sm font-semibold
                  text-primary
                  transition-colors
                  hover:bg-blue-50
                  dark:border-blue-800
                  dark:text-accent
                  dark:hover:bg-blue-950
                "
                            >
                                Live Demo
                                <ExternalLink size={17} />
                            </motion.a>
                        )}
                    </div>

                    {/* Deployment Status */}
                    {!project.liveDemo && (
                        <p
                            className="
                mt-5 inline-flex items-center gap-2
                text-xs text-slate-500
                dark:text-slate-400
              "
                        >
                            <ArrowRight size={13} />
                            Live preview coming soon
                        </p>
                    )}
                </div>
            </div>
        </motion.article>
    );
}