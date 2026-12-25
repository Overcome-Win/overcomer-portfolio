import { motion } from "motion/react";
import { BookOpen } from "lucide-react";

export default function SkillCard({ skill, index }) {
    const Icon = skill.icon;

    return (
        <motion.article
            layout
            initial={{
                opacity: 0,
                y: 25,
                scale: 0.95,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
            }}
            exit={{
                opacity: 0,
                scale: 0.95,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: 0.4,
                delay: index * 0.06,
                layout: {
                    duration: 0.3,
                },
            }}
            whileHover={{
                y: -7,
                transition: {
                    duration: 0.2,
                },
            }}
            className="
        group relative flex h-full
        flex-col overflow-hidden
        rounded-2xl
        border border-slate-200
        bg-white p-6
        transition-colors duration-300
        hover:border-blue-400
        dark:border-slate-800
        dark:bg-slate-900
        dark:hover:border-blue-500
      "
        >
            {/* Decorative Hover Background */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          -top-16 -right-16
          h-40 w-40 rounded-full
          opacity-0 blur-3xl
          transition-opacity duration-500
          group-hover:opacity-15
        "
                style={{
                    backgroundColor: skill.color,
                }}
            />

            {/* Card Header */}
            <div
                className="
          relative flex items-start
          justify-between gap-2
        "
            >
                {/* Technology Icon */}
                <motion.div
                    whileHover={{
                        scale: 1.12,
                        rotate: 5,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                    className="
            flex h-16 w-16 shrink-0
            items-center justify-center
            rounded-2xl
            border border-slate-100
            bg-slate-50
            dark:border-slate-700
            dark:bg-slate-800
          "
                >
                    <Icon
                        size={36}
                        aria-hidden="true"
                        style={{
                            color:
                                skill.id === "github"
                                    ? undefined
                                    : skill.color,
                        }}
                        className={
                            skill.id === "github"
                                ? "text-slate-900 dark:text-white"
                                : ""
                        }
                    />
                </motion.div>

                {/* Learning Badge */}
                {skill.learning && (
                    <span
                        className="
              inline-flex items-center
              gap-1.5 rounded-full
              border border-blue-200
              bg-blue-50 px-2.5 py-1
              text-[11px] font-medium
              text-blue-700
              dark:border-blue-900
              dark:bg-blue-950
              dark:text-blue-300
            "
                    >
                        <BookOpen size={12} />
                        Learning
                    </span>
                )}
            </div>

            {/* Technology Name */}
            <div className="relative mt-6">
                <h3
                    className="
            text-xl font-bold
            tracking-tight text-slate-900
            transition-colors
            group-hover:text-primary
            dark:text-white
            dark:group-hover:text-accent
          "
                >
                    {skill.name}
                </h3>

                {/* Technology Type */}
                <p
                    className="
            mt-1 text-xs font-medium
            text-primary dark:text-accent
          "
                >
                    {skill.type}
                </p>
            </div>

            {/* Description */}
            <p
                className="
          relative mt-4 grow
          text-sm leading-7
          text-slate-600
          dark:text-slate-400
        "
            >
                {skill.description}
            </p>

            {/* Decorative Bottom Accent */}
            <div
                aria-hidden="true"
                className="
          absolute bottom-0 left-0
          h-1 w-0 rounded-full
          transition-all duration-500
          group-hover:w-full
        "
                style={{
                    backgroundColor: skill.color,
                }}
            />
        </motion.article>
    );
}