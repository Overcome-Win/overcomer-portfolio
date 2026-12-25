import { useState } from "react";
import { Server } from "lucide-react";
import {
    motion,
    AnimatePresence,
} from "motion/react";

import {
    CodeXml,
    Wrench,
    BookOpen,
    Layers,
    GraduationCap,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";

import {
    skills,
    skillCategories,
} from "../data/skills";

const categoryIcons = {
    all: Layers,
    frontend: CodeXml,
    tools: Wrench,
    learning: BookOpen,
    backend: Server,
};

export default function Skills() {
    const [activeCategory, setActiveCategory] =
        useState("all");

    // Separate current skills and learning technologies
    const currentSkills = skills.filter(
        (skill) => !skill.learning
    );

    const learningSkills = skills.filter(
        (skill) => skill.learning
    );

    // Filter current technologies
    const filteredSkills =
        activeCategory === "all"
            ? currentSkills
            : currentSkills.filter(
                (skill) => skill.category === activeCategory
            );

    // Determine when to show learning section
    const showLearning =
        activeCategory === "all" ||
        activeCategory === "learning";

    // Dynamic category counters
    const getCategoryCount = (categoryId) => {
        if (categoryId === "all") {
            return skills.length;
        }

        return skills.filter(
            (skill) => skill.category === categoryId
        ).length;
    };

    return (
        <section
            id="skills"
            className="
        relative overflow-hidden
        bg-light px-6 py-24
        transition-colors duration-300
        lg:px-12 lg:py-32
        dark:bg-dark
      "
        >
            {/* Decorative Background */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          -right-40 top-20
          h-96 w-96 rounded-full
          bg-blue-500/5
          blur-[120px]
        "
            />

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          bottom-0 -left-40
          h-96 w-96 rounded-full
          bg-blue-500/5
          blur-[120px]
        "
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Section Heading */}
                <SectionTitle
                    label="Technical Expertise"
                    title="My"
                    highlight="Skills."
                    description="The technologies and tools I use to bring ideas to life, along with the ones I'm currently exploring."
                />

                {/* Skills Overview */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.6,
                    }}
                    className="
            mx-auto mb-12 grid
            max-w-2xl grid-cols-2
            gap-4
          "
                >
                    {/* Current Skills Counter */}
                    <div
                        className="
              rounded-2xl
              border border-slate-200
              bg-white p-6
              text-center
              dark:border-slate-800
              dark:bg-slate-900
            "
                    >
                        <div
                            className="
                mb-3 flex justify-center
                text-primary dark:text-accent
              "
                        >
                            <CodeXml size={26} />
                        </div>

                        <p
                            className="
                text-4xl font-bold
                text-slate-900
                dark:text-white
              "
                        >
                            {currentSkills.length}
                        </p>

                        <p
                            className="
                mt-2 text-sm
                text-slate-600
                dark:text-slate-400
              "
                        >
                            Current Skills
                        </p>
                    </div>

                    {/* Learning Counter */}
                    <div
                        className="
              rounded-2xl
              border border-slate-200
              bg-white p-6
              text-center
              dark:border-slate-800
              dark:bg-slate-900
            "
                    >
                        <div
                            className="
                mb-3 flex justify-center
                text-primary dark:text-accent
              "
                        >
                            <GraduationCap size={26} />
                        </div>

                        <p
                            className="
                text-4xl font-bold
                text-slate-900
                dark:text-white
              "
                        >
                            {learningSkills.length}
                        </p>

                        <p
                            className="
                mt-2 text-sm
                text-slate-600
                dark:text-slate-400
              "
                        >
                            Currently Learning
                        </p>
                    </div>
                </motion.div>

                {/* Category Filters */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 15,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.5,
                    }}
                    role="group"
                    aria-label="Filter technical skills"
                    className="
            mb-12 flex flex-wrap
            items-center justify-center
            gap-3
          "
                >
                    {skillCategories.map((category) => {
                        const Icon = categoryIcons[category.id];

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
                  relative inline-flex
                  items-center gap-2
                  overflow-hidden rounded-xl
                  border px-4 py-3
                  text-sm font-medium
                  transition-colors duration-300
                  sm:px-5
                  ${isActive
                                        ? `
                        border-primary
                        bg-primary text-white
                        shadow-lg shadow-blue-500/20
                      `
                                        : `
                        border-slate-200
                        bg-white text-slate-600
                        hover:border-primary
                        hover:text-primary
                        dark:border-slate-700
                        dark:bg-slate-900
                        dark:text-slate-300
                        dark:hover:border-accent
                        dark:hover:text-accent
                      `
                                    }
                `}
                            >
                                <Icon size={17} />

                                <span>{category.label}</span>

                                <span
                                    className={`
                    rounded-full px-2 py-0.5
                    text-[11px] font-semibold
                    ${isActive
                                            ? "bg-white/20 text-white"
                                            : `
                          bg-slate-100
                          text-slate-500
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

                {/* Accessible Filter Announcement */}
                <p
                    className="sr-only"
                    aria-live="polite"
                >
                    Showing {getCategoryCount(activeCategory)}
                    {" "}technologies.
                </p>

                {/* Current Skills Grid */}
                <motion.div
                    layout
                    className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
                >
                    <AnimatePresence>
                        {filteredSkills.map((skill, index) => (
                            <SkillCard
                                key={skill.id}
                                skill={skill}
                                index={index}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Currently Learning Section */}
                <AnimatePresence>
                    {showLearning && (
                        <motion.div
                            key="learning-section"
                            layout
                            initial={{
                                opacity: 0,
                                y: 25,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: 15,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.1,
                            }}
                            transition={{
                                duration: 0.5,
                            }}
                            className={
                                activeCategory === "all"
                                    ? "mt-24"
                                    : "mt-0"
                            }
                        >
                            {/* Learning Heading */}
                            <div className="mb-10 text-center">
                                <div
                                    className="
                    mb-5 inline-flex
                    h-14 w-14
                    items-center justify-center
                    rounded-2xl
                    bg-blue-100
                    text-primary
                    dark:bg-blue-950
                    dark:text-accent
                  "
                                >
                                    <GraduationCap size={28} />
                                </div>

                                <h3
                                    className="
                    text-3xl font-bold
                    tracking-tight
                    text-slate-900
                    dark:text-white
                  "
                                >
                                    Currently{" "}
                                    <span
                                        className="
                      text-primary
                      dark:text-accent
                    "
                                    >
                                        Learning.
                                    </span>
                                </h3>

                                <p
                                    className="
                    mx-auto mt-4 max-w-xl
                    text-base leading-7
                    text-slate-600
                    dark:text-slate-400
                  "
                                >
                                    I'm expanding my development skills
                                    into cross-platform applications
                                    with Flutter and Dart.
                                </p>
                            </div>

                            {/* Learning Cards */}
                            <div
                                className="
                  mx-auto grid max-w-2xl
                  grid-cols-1 gap-5
                  sm:grid-cols-2
                "
                            >
                                {learningSkills.map((skill, index) => (
                                    <SkillCard
                                        key={skill.id}
                                        skill={skill}
                                        index={index}
                                    />
                                ))}
                            </div>

                            {/* Growth Statement */}
                            <div
                                className="
                  mx-auto mt-12
                  max-w-2xl text-center
                "
                            >
                                <div
                                    className="
                    mx-auto mb-6 h-px w-20
                    bg-blue-500/40
                  "
                                />

                                <p
                                    className="
                    text-sm italic leading-7
                    text-slate-500
                    dark:text-slate-400
                  "
                                >
                                    Every new skill is an opportunity
                                    to grow, create, and serve others
                                    with greater purpose.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}