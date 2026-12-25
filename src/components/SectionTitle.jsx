import { motion } from "motion/react";

export default function SectionTitle({
    label,
    title,
    highlight,
    description,
    align = "center",
}) {
    const isCenter = align === "center";

    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className={`
        mb-14
        ${isCenter ? "text-center" : "text-left"}
      `}
        >
            {/* Section Label */}
            <div
                className={`
          mb-4 flex items-center gap-3
          ${isCenter ? "justify-center" : "justify-start"}
        `}
            >
                <span className="h-px w-8 bg-primary dark:bg-accent" />

                <span
                    className="
            text-xs font-semibold uppercase
            tracking-[0.25em]
            text-primary dark:text-accent
          "
                >
                    {label}
                </span>

                {isCenter && (
                    <span className="h-px w-8 bg-primary dark:bg-accent" />
                )}
            </div>

            {/* Main Heading */}
            <h2
                className="
          text-4xl font-bold tracking-tight
          text-slate-900
          sm:text-5xl
          dark:text-white
        "
            >
                {title}{" "}
                <span className="text-primary dark:text-accent">
                    {highlight}
                </span>
            </h2>

            {/* Description */}
            {description && (
                <p
                    className={`
            mt-5 max-w-2xl text-base leading-relaxed
            text-slate-600 dark:text-slate-400
            sm:text-lg
            ${isCenter ? "mx-auto" : ""}
          `}
                >
                    {description}
                </p>
            )}
        </motion.div>
    );
}