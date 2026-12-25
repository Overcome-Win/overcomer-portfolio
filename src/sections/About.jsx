import { motion } from "motion/react";

import {
    Heart,
    ShieldCheck,
    Award,
    Mountain,
    Target,
    ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import { personal } from "../data/personal";

const valueIcons = {
    faith: Heart,
    integrity: ShieldCheck,
    excellence: Award,
    perseverance: Mountain,
};

export default function About() {
    return (
        <section
            id="about"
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
          -left-40 top-20
          h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]
        "
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Section Heading */}
                <SectionTitle
                    label="Introduction"
                    title="About"
                    highlight="Me."
                    description="Get to know the person, purpose, and values behind the code."
                />

                {/* Main About Content */}
                <div
                    className="
            grid items-center gap-16
            lg:grid-cols-2
          "
                >
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-full max-w-md">
                            {/* Decorative Border */}
                            <div
                                aria-hidden="true"
                                className="
                  absolute inset-0
                  translate-x-3 translate-y-3
                  rounded-3xl
                  border-2 border-blue-500/20
                "
                            />

                            {/* Main Profile Container */}
                            <div
                                className="
                  relative overflow-hidden
                  rounded-3xl
                  border border-slate-200
                  bg-slate-50
                  shadow-xl shadow-slate-200/40
                  dark:border-slate-700
                  dark:bg-dark dark:shadow-none
                "
                            >
                                {/* Image or Initials */}
                                <div
                                    className="
                    relative flex aspect-square
                    items-center justify-center
                    overflow-hidden
                    bg-linear-to-br
                    from-blue-100 via-blue-50
                    to-slate-100
                    dark:from-blue-950
                    dark:via-slate-900
                    dark:to-dark
                  "
                                >
                                    {personal.profileImage ? (
                                        <img
                                            src={personal.profileImage}
                                            alt={personal.name}
                                            loading="lazy"
                                            className="
                        h-full w-full object-cover
                        transition-transform duration-700
                        hover:scale-105
                      "
                                        />
                                    ) : (
                                        <div className="text-center">
                                            <p
                                                className="
                          text-8xl font-bold
                          tracking-tighter
                          text-primary
                          sm:text-9xl
                          dark:text-accent
                        "
                                            >
                                                {personal.initials}.
                                            </p>

                                            <p
                                                className="
                          mt-5 text-xs
                          font-semibold uppercase
                          tracking-[0.4em]
                          text-blue-600
                          dark:text-blue-400
                        "
                                            >
                                                {personal.brand}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Profile Details */}
                                <div className="p-6">
                                    <h3
                                        className="
                      text-2xl font-bold
                      text-slate-900 dark:text-white
                    "
                                    >
                                        {personal.name}
                                    </h3>

                                    <p
                                        className="
                      mt-1 text-sm font-medium
                      text-primary dark:text-accent
                    "
                                    >
                                        {personal.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Biography */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                    >
                        <h3
                            className="
                text-3xl font-bold leading-tight
                tracking-tight text-slate-900
                sm:text-4xl dark:text-white
              "
                        >
                            {personal.about.heading}
                        </h3>

                        <div className="mt-6 space-y-5">
                            {personal.about.biography.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="
                    text-base leading-8
                    text-slate-600
                    dark:text-slate-400
                  "
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        {/* Personal Mission */}
                        <div
                            className="
                mt-8 rounded-2xl
                border border-blue-200
                bg-blue-50 p-6
                dark:border-blue-900/60
                dark:bg-blue-950/30
              "
                        >
                            <div className="flex items-center gap-3">
                                <Target
                                    size={21}
                                    className="text-primary dark:text-accent"
                                />

                                <h4
                                    className="
                    font-semibold
                    text-primary dark:text-accent
                  "
                                >
                                    My Mission
                                </h4>
                            </div>

                            <p
                                className="
                  mt-3 text-sm leading-7
                  text-slate-700 dark:text-slate-300
                "
                            >
                                {personal.about.mission}
                            </p>
                        </div>

                        {/* Contact Link */}
                        <a
                            href="#contact"
                            className="
                group mt-8 inline-flex
                items-center gap-2
                font-semibold
                text-primary dark:text-accent
              "
                        >
                            Let's connect

                            <ArrowUpRight
                                size={18}
                                className="
                  transition-transform
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
                            />
                        </a>
                    </motion.div>
                </div>

                {/* Core Values */}
                <div className="mt-28">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-10 text-center"
                    >
                        <h3
                            className="
                text-3xl font-bold
                tracking-tight text-slate-900
                dark:text-white
              "
                        >
                            My Core{" "}
                            <span className="text-primary dark:text-accent">
                                Values.
                            </span>
                        </h3>

                        <p
                            className="
                mt-4 text-slate-600
                dark:text-slate-400
              "
                        >
                            The principles that guide how I live and work.
                        </p>
                    </motion.div>

                    {/* Value Cards */}
                    <div
                        className="
              grid grid-cols-1 gap-5
              sm:grid-cols-2
              lg:grid-cols-4
            "
                    >
                        {personal.values.map((value, index) => {
                            const Icon = valueIcons[value.id] ?? Heart;

                            return (
                                <motion.article
                                    key={value.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1,
                                    }}
                                    whileHover={{
                                        y: -6,
                                        transition: { duration: 0.2 },
                                    }}
                                    className="
                    group rounded-2xl
                    border border-slate-200
                    bg-slate-50 p-6
                    transition-colors duration-300
                    hover:border-blue-400
                    dark:border-slate-800
                    dark:bg-dark
                    dark:hover:border-blue-500
                  "
                                >
                                    {/* Icon */}
                                    <div
                                        className="
                      mb-5 flex h-12 w-12
                      items-center justify-center
                      rounded-xl bg-blue-100
                      text-primary
                      transition-colors duration-300
                      group-hover:bg-primary
                      group-hover:text-white
                      dark:bg-blue-950
                      dark:text-accent
                      dark:group-hover:bg-primary
                      dark:group-hover:text-white
                    "
                                    >
                                        <Icon size={24} />
                                    </div>

                                    {/* Title */}
                                    <h4
                                        className="
                      text-lg font-semibold
                      text-slate-900 dark:text-white
                    "
                                    >
                                        {value.title}
                                    </h4>

                                    {/* Description */}
                                    <p
                                        className="
                      mt-3 text-sm leading-7
                      text-slate-600
                      dark:text-slate-400
                    "
                                    >
                                        {value.description}
                                    </p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}