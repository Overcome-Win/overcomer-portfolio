import { motion } from "motion/react";
import { Quote, BookOpen, ArrowRight } from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import { personal } from "../data/personal";

export default function Faith() {
    return (
        <section
            id="faith"
            className="
        relative isolate overflow-hidden
        bg-blue-50/60 px-6 py-24
        transition-colors duration-300
        lg:px-12 lg:py-32
        dark:bg-dark
      "
        >
            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          top-1/2 left-1/2 -z-10
          h-[600px] w-[600px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-blue-500/10
          blur-[150px]
        "
            />

            <div className="mx-auto max-w-5xl">
                {/* Section Heading */}
                <SectionTitle
                    label="Faith & Identity"
                    title="My"
                    highlight="Faith."
                    description="The foundation of my purpose and the meaning behind my prophetic name."
                />

                {/* Decorative Cross */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-10 flex justify-center"
                    aria-hidden="true"
                >
                    <div
                        className="
              relative flex h-24 w-24
              items-center justify-center
              rounded-full
              border border-blue-300/50
              bg-blue-100/50
              dark:border-blue-800
              dark:bg-blue-950/40
            "
                    >
                        <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            className="
                h-12 w-12
                text-primary dark:text-accent
              "
                        >
                            <path d="M24 5V43" />
                            <path d="M11 17H37" />
                        </svg>
                    </div>
                </motion.div>

                {/* Prophetic Identity */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center"
                >
                    <p
                        className="
              text-xs font-semibold uppercase
              tracking-[0.35em]
              text-slate-500 dark:text-slate-400
            "
                    >
                        My Prophetic Name
                    </p>

                    <h3
                        className="
              mt-5 bg-linear-to-r
              from-blue-700 to-blue-500
              bg-clip-text
              text-4xl font-bold tracking-tight
              text-transparent
              sm:text-6xl lg:text-7xl
              dark:from-blue-400 dark:to-sky-300
            "
                    >
                        {personal.faith.identity}.
                    </h3>

                    <div
                        className="
              mx-auto mt-7 h-px w-24
              bg-blue-500/50
            "
                    />
                </motion.div>

                {/* Bible Verse */}
                <motion.figure
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="
            relative mx-auto mt-14
            max-w-3xl rounded-3xl
            border border-blue-200/70
            bg-white/80 p-8
            text-center shadow-xl
            shadow-blue-500/5
            sm:p-12
            dark:border-blue-900/60
            dark:bg-slate-900/80
          "
                >
                    <Quote
                        size={38}
                        aria-hidden="true"
                        className="
              mx-auto mb-6
              text-blue-400/70
            "
                    />

                    <blockquote
                        className="
              text-xl font-medium italic
              leading-relaxed text-slate-800
              sm:text-2xl
              dark:text-slate-100
            "
                    >
                        “{personal.faith.verse}”
                    </blockquote>

                    <figcaption
                        className="
              mt-7 flex items-center
              justify-center gap-2
              text-sm font-semibold
              text-primary dark:text-accent
            "
                    >
                        <BookOpen size={18} />

                        <cite className="not-italic">
                            {personal.faith.reference}
                        </cite>
                    </figcaption>
                </motion.figure>

                {/* Personal Faith Statement */}
                <div
                    className="
            mx-auto mt-14 max-w-3xl
            space-y-6 text-center
          "
                >
                    {personal.faith.statement.map((paragraph, index) => (
                        <motion.p
                            key={paragraph}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                            }}
                            className="
                text-base leading-8
                text-slate-600
                sm:text-lg
                dark:text-slate-400
              "
                        >
                            {paragraph}
                        </motion.p>
                    ))}
                </div>

                {/* Personal Declaration */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="
            mx-auto mt-14 max-w-2xl
            border-t border-blue-200/70
            pt-10 text-center
            dark:border-blue-900/60
          "
                >
                    <p
                        className="
              text-lg font-semibold
              leading-8 text-primary
              dark:text-accent
            "
                    >
                        {personal.faith.declaration}
                    </p>

                    <a
                        href="#contact"
                        className="
              group mt-8 inline-flex
              items-center gap-2
              rounded-xl bg-primary
              px-6 py-3.5
              text-sm font-semibold text-white
              shadow-lg shadow-blue-500/20
              transition-colors hover:bg-blue-700
            "
                    >
                        Get In Touch

                        <ArrowRight
                            size={18}
                            className="
                transition-transform
                group-hover:translate-x-1
              "
                        />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}