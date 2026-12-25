import { useEffect, useRef } from "react";

import { motion } from "motion/react";

import {
    X,
    ExternalLink,
    CheckCircle2,
    Target,
    Layers,
    Lightbulb,
    Wrench,
    Rocket,
    BookOpen,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import ProjectPreview from "./ProjectPreview";

function DetailList({ title, icon: Icon, items }) {
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <section className="mt-8">
            <h3
                className="
          mb-4 flex items-center gap-3
          text-lg font-semibold
          text-slate-900 dark:text-white
        "
            >
                <Icon
                    size={21}
                    className="text-primary dark:text-accent"
                />

                {title}
            </h3>

            <ul className="space-y-3">
                {items.map((item) => (
                    <li
                        key={item}
                        className="
              flex items-start gap-3
              text-sm leading-7
              text-slate-600 dark:text-slate-400
            "
                    >
                        <CheckCircle2
                            size={17}
                            className="
                mt-1 shrink-0
                text-primary dark:text-accent
              "
                        />

                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function ProjectModal({
    project,
    onClose,
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        const previousOverflow =
            document.body.style.overflow;

        const previousFocus = document.activeElement;

        dialog.showModal();

        document.body.style.overflow = "hidden";

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow = previousOverflow;

            if (previousFocus instanceof HTMLElement) {
                previousFocus.focus();
            }
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="project-modal-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="
        project-dialog
        m-auto w-[92%] max-w-3xl
        overflow-hidden rounded-3xl
        border border-slate-200
        bg-white p-0
        text-slate-900 shadow-2xl
        dark:border-slate-700
        dark:bg-slate-900
        dark:text-white
      "
        >
            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.96,
                    y: 15,
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.25,
                }}
                className="max-h-[85dvh] overflow-y-auto"
            >
                {/* Sticky Modal Header */}
                <div
                    className="
            sticky top-0 z-20
            flex items-center justify-between
            gap-4 border-b border-slate-200
            bg-white/95 px-6 py-5
            backdrop-blur-xl
            dark:border-slate-700
            dark:bg-slate-900/95
          "
                >
                    <div>
                        <p
                            className="
                text-xs font-semibold uppercase
                tracking-[0.2em]
                text-primary dark:text-accent
              "
                        >
                            Project Details
                        </p>

                        <h2
                            id="project-modal-title"
                            className="
                mt-1 text-xl font-bold
                text-slate-900
                dark:text-white
              "
                        >
                            {project.title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close project details"
                        className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl border
              border-slate-200
              text-slate-600
              transition-colors
              hover:bg-slate-100
              dark:border-slate-700
              dark:text-slate-300
              dark:hover:bg-slate-800
            "
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 sm:p-8">
                    <ProjectPreview project={project} />

                    {/* Project Information */}
                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div
                            className="
                rounded-xl bg-slate-50 p-4
                dark:bg-slate-800
              "
                        >
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Category
                            </p>

                            <p className="mt-2 text-sm font-semibold">
                                {project.categoryLabel}
                            </p>
                        </div>

                        <div
                            className="
                rounded-xl bg-slate-50 p-4
                dark:bg-slate-800
              "
                        >
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Project Type
                            </p>

                            <p className="mt-2 text-sm font-semibold">
                                {project.type}
                            </p>
                        </div>

                        <div
                            className="
                rounded-xl bg-slate-50 p-4
                dark:bg-slate-800
              "
                        >
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Status
                            </p>

                            <p className="mt-2 text-sm font-semibold">
                                {project.status}
                            </p>
                        </div>
                    </div>

                    {/* Overview */}
                    <section className="mt-8">
                        <h3 className="flex items-center gap-3 text-lg font-semibold">
                            <BookOpen
                                size={21}
                                className="text-primary dark:text-accent"
                            />

                            Project Overview
                        </h3>

                        <p
                            className="
                mt-4 text-sm leading-7
                text-slate-600 dark:text-slate-400
              "
                        >
                            {project.overview}
                        </p>
                    </section>

                    {/* Objective */}
                    <section
                        className="
              mt-8 rounded-2xl
              border border-blue-200
              bg-blue-50 p-5
              dark:border-blue-900
              dark:bg-blue-950/30
            "
                    >
                        <h3
                            className="
                flex items-center gap-3
                font-semibold
                text-primary dark:text-accent
              "
                        >
                            <Target size={20} />
                            Project Objective
                        </h3>

                        <p
                            className="
                mt-3 text-sm leading-7
                text-slate-700 dark:text-slate-300
              "
                        >
                            {project.objective}
                        </p>
                    </section>

                    {/* Technology Stack */}
                    <section className="mt-8">
                        <h3 className="flex items-center gap-3 text-lg font-semibold">
                            <Layers
                                size={21}
                                className="text-primary dark:text-accent"
                            />

                            Technology Stack
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="
                    rounded-lg border
                    border-slate-200
                    bg-slate-50 px-3 py-2
                    text-xs font-medium
                    text-slate-700
                    dark:border-slate-700
                    dark:bg-slate-800
                    dark:text-slate-300
                  "
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Key Features */}
                    <DetailList
                        title="Key Features"
                        icon={CheckCircle2}
                        items={project.features}
                    />

                    {/* Development Challenges */}
                    <DetailList
                        title="Development Challenges"
                        icon={Wrench}
                        items={project.challenges}
                    />

                    {/* Lessons Learned */}
                    <DetailList
                        title="What I Learned"
                        icon={Lightbulb}
                        items={project.learnings}
                    />

                    {/* Future Improvements */}
                    <DetailList
                        title="Future Improvements"
                        icon={Rocket}
                        items={project.futureImprovements}
                    />

                    {/* External Links */}
                    {(project.github || project.liveDemo) && (
                        <div
                            className="
                mt-10 flex flex-wrap gap-3
                border-t border-slate-200 pt-7
                dark:border-slate-700
              "
                        >
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    inline-flex items-center gap-2
                    rounded-xl bg-primary
                    px-5 py-3 text-sm
                    font-semibold text-white
                    transition-colors
                    hover:bg-blue-700
                  "
                                >
                                    <FaGithub size={19} />
                                    View Source Code
                                </a>
                            )}

                            {project.liveDemo && (
                                <a
                                    href={project.liveDemo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    inline-flex items-center gap-2
                    rounded-xl border
                    border-primary
                    px-5 py-3 text-sm
                    font-semibold text-primary
                    transition-colors
                    hover:bg-blue-50
                    dark:border-accent
                    dark:text-accent
                    dark:hover:bg-blue-950
                  "
                                >
                                    <ExternalLink size={18} />
                                    Visit Website
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </dialog>
    );
}