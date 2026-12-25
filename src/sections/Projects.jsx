import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";

import {
    Layers,
    Monitor,
    Smartphone,
    FolderOpen,
    Code2,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

import {
    projects,
    projectCategories,
} from "../data/projects";

const categoryIcons = {
    all: Layers,
    web: Monitor,
    mobile: Smartphone,
    other: FolderOpen,
};

export default function Projects() {
    const [activeCategory, setActiveCategory] =
        useState("all");

    const [selectedProject, setSelectedProject] =
        useState(null);

    // Display categories that contain projects
    const availableCategories = projectCategories.filter(
        (category) =>
            category.id === "all" ||
            projects.some(
                (project) => project.category === category.id
            )
    );

    // Filter projects
    const filteredProjects =
        activeCategory === "all"
            ? projects
            : projects.filter(
                (project) =>
                    project.category === activeCategory
            );

    // Prioritize featured projects
    const orderedProjects = [
        ...filteredProjects.filter(
            (project) => project.featured
        ),
        ...filteredProjects.filter(
            (project) => !project.featured
        ),
    ];

    // Count projects in each category
    const getCategoryCount = (categoryId) => {
        if (categoryId === "all") {
            return projects.length;
        }

        return projects.filter(
            (project) => project.category === categoryId
        ).length;
    };

    const openProject = (project) => {
        setSelectedProject(project);
    };

    const closeProject = () => {
        setSelectedProject(null);
    };

    return (
        <section
            id="projects"
            className="
        relative overflow-hidden
        bg-white px-6 py-24
        transition-colors duration-300
        lg:px-12 lg:py-32
        dark:bg-slate-900
      "
        >
            {/* Decorative Background */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          -top-40 -right-40
          h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]
        "
            />

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          bottom-0 -left-40
          h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]
        "
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Section Heading */}
                <SectionTitle
                    label="Portfolio"
                    title="My"
                    highlight="Projects."
                    description="A collection of what I'm building, the problems I'm solving, and the lessons I'm learning along the way."
                />

                {/* Category Filters */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    role="group"
                    aria-label="Filter projects"
                    className="
            mb-12 flex flex-wrap
            items-center justify-center gap-3
          "
                >
                    {availableCategories.map((category) => {
                        const Icon =
                            categoryIcons[category.id] ?? FolderOpen;

                        const isActive =
                            activeCategory === category.id;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                    setActiveCategory(category.id)
                                }
                                className={`
                  inline-flex items-center gap-2
                  rounded-xl border px-5 py-3
                  text-sm font-medium
                  transition-colors duration-300
                  ${isActive
                                        ? `
                        border-primary bg-primary
                        text-white shadow-lg
                        shadow-blue-500/20
                      `
                                        : `
                        border-slate-200
                        bg-slate-50 text-slate-600
                        hover:border-primary
                        hover:text-primary
                        dark:border-slate-700
                        dark:bg-dark
                        dark:text-slate-300
                        dark:hover:border-accent
                        dark:hover:text-accent
                      `
                                    }
                `}
                            >
                                <Icon size={17} />

                                {category.label}

                                <span
                                    className={`
                    rounded-full px-2 py-0.5
                    text-[11px] font-semibold
                    ${isActive
                                            ? "bg-white/20 text-white"
                                            : `
                          bg-slate-200 text-slate-600
                          dark:bg-slate-800
                          dark:text-slate-400
                        `
                                        }
                  `}
                                >
                                    {getCategoryCount(category.id)}
                                </span>
                            </button>
                        );
                    })}
                </motion.div>

                {/* Accessible Filter Status */}
                <p
                    className="sr-only"
                    aria-live="polite"
                >
                    Showing {filteredProjects.length}{" "}
                    {filteredProjects.length === 1
                        ? "project"
                        : "projects"}.
                </p>

                {/* Project Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="
              grid grid-cols-1 gap-7
              md:grid-cols-2
              xl:grid-cols-3
            "
                    >
                        {orderedProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                onViewDetails={openProject}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <div className="py-16 text-center">
                        <FolderOpen
                            size={42}
                            className="mx-auto text-slate-400"
                        />

                        <p className="mt-5 text-slate-500 dark:text-slate-400">
                            No projects available in this category yet.
                        </p>
                    </div>
                )}

                {/* Future Projects Message */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="
            mx-auto mt-16 max-w-2xl
            text-center
          "
                >
                    <div
                        className="
              mx-auto flex h-12 w-12
              items-center justify-center
              rounded-xl bg-blue-50
              text-primary
              dark:bg-blue-950
              dark:text-accent
            "
                    >
                        <Code2 size={23} />
                    </div>

                    <h3
                        className="
              mt-5 text-xl font-semibold
              text-slate-900 dark:text-white
            "
                    >
                        More projects on the way.
                    </h3>

                    <p
                        className="
              mt-3 text-sm leading-7
              text-slate-600 dark:text-slate-400
            "
                    >
                        I'm continuing to explore web and mobile
                        development as I learn new technologies
                        and turn ideas into applications.
                    </p>
                </motion.div>
            </div>

            {/* Project Details Modal */}
            {selectedProject && (
                <ProjectModal
                    key={selectedProject.id}
                    project={selectedProject}
                    onClose={closeProject}
                />
            )}
        </section>
    );
}