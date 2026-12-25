
import { motion, useReducedMotion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import {
    ArrowRight,
    ArrowDown,
    Download,
    Mail,
} from "lucide-react";

import {
    FaGithub as Github,
    FaLinkedin as Linkedin,
    FaFacebook as Facebook,
} from "react-icons/fa";

import { personal } from "../data/personal";
import AnimatedBackground from "../components/AnimatedBackground";

export default function Hero({ theme }) {
    const reduceMotion = useReducedMotion();

    const fadeUp = {
        hidden: {
            opacity: 0,
            y: reduceMotion ? 0 : 25,
        },
        visible: {
            opacity: 1,
            y: 0,
        },
    };

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: reduceMotion ? 0 : 0.15,
            },
        },
    };

    const socialLinks = [
        {
            name: "GitHub",
            href: personal.github,
            icon: Github,
        },
        {
            name: "LinkedIn",
            href: personal.linkedin,
            icon: Linkedin,
        },
        {
            name: "Facebook",
            href: personal.facebook,
            icon: Facebook,
        },
        {
            name: "Email",
            href: personal.email ? `mailto:${personal.email}` : "",
            icon: Mail,
        },
    ].filter((link) => link.href);

    return (
        <section
            id="home"
            className="
        relative isolate flex min-h-screen
        items-center overflow-hidden
        bg-light pt-28 pb-20
        dark:bg-dark
      "
        >
            {/* Animated Particle Background */}
            <AnimatedBackground theme={theme} />

            {/* Decorative Blue Glow */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute -right-32 top-1/4
          h-96 w-96 rounded-full bg-blue-500/10
          blur-[120px] dark:bg-blue-600/15
        "
            />

            <div className="
        relative z-10 mx-auto grid w-full max-w-7xl
        items-center gap-16 px-6
        lg:grid-cols-2 lg:px-12
      ">
                {/* Hero Text */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    className="text-center lg:text-left"
                >
                    {/* Brand Label */}
                    <motion.div
                        variants={fadeUp}
                        className="
              mb-6 inline-flex items-center gap-2
              rounded-full border border-blue-200
              bg-blue-50 px-4 py-2
              dark:border-blue-900 dark:bg-blue-950/50
            "
                    >
                        <span className="
              h-2 w-2 rounded-full bg-blue-500
              motion-safe:animate-pulse
            " />

                        <span className="
              text-xs font-semibold tracking-[0.2em]
              text-primary dark:text-accent
            ">
                            OVERCOMER
                        </span>
                    </motion.div>

                    {/* Greeting */}
                    <motion.p
                        variants={fadeUp}
                        className="
              mb-3 text-sm font-semibold uppercase
              tracking-[0.25em] text-slate-500
              dark:text-slate-400
            "
                    >
                        Hello, I am
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        variants={fadeUp}
                        className="
              text-5xl font-bold leading-tight
              tracking-tight text-slate-900
              sm:text-6xl xl:text-7xl
              dark:text-white
            "
                    >
                        {personal.name}
                        <span className="text-primary dark:text-accent">.</span>
                    </motion.h1>

                    {/* Typing Animation */}
                    <motion.div
                        variants={fadeUp}
                        className="
              mt-5 min-h-10 text-xl font-semibold
              text-primary sm:text-2xl xl:text-3xl
              dark:text-accent
            "
                    >
                        {reduceMotion ? (
                            personal.role
                        ) : (
                            <TypeAnimation
                                sequence={personal.titles.flatMap(
                                    (title) => [title, 2200]
                                )}
                                wrapper="span"
                                speed={50}
                                deletionSpeed={65}
                                repeat={Infinity}
                                cursor={true}
                            />
                        )}
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        variants={fadeUp}
                        className="
              mx-auto mt-6 max-w-xl text-base
              leading-relaxed text-slate-600
              sm:text-lg dark:text-slate-400
              lg:mx-0
            "
                    >
                        {personal.tagline}
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                        variants={fadeUp}
                        className="
              mt-9 flex flex-wrap items-center
              justify-center gap-4 lg:justify-start
            "
                    >
                        <motion.a
                            whileHover={{ y: reduceMotion ? 0 : -3 }}
                            whileTap={{ scale: 0.97 }}
                            href="#projects"
                            className="
                inline-flex items-center gap-2
                rounded-xl bg-primary px-6 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-blue-500/20
                transition-colors hover:bg-blue-700
              "
                        >
                            View Projects
                            <ArrowRight size={18} />
                        </motion.a>

                        {personal.resume && (
                            <motion.a
                                whileHover={{ y: reduceMotion ? 0 : -3 }}
                                whileTap={{ scale: 0.97 }}
                                href={personal.resume}
                                download="Ken-Felongco-Resume.pdf"
                                className="
                  inline-flex items-center gap-2
                  rounded-xl border border-primary
                  px-6 py-3.5 text-sm font-semibold
                  text-primary transition-colors
                  hover:bg-blue-50 dark:border-accent
                  dark:text-accent dark:hover:bg-blue-950
                "
                            >
                                <Download size={18} />
                                Download CV
                            </motion.a>
                        )}
                    </motion.div>

                    {/* Social Links */}
                    {socialLinks.length > 0 && (
                        <motion.div
                            variants={fadeUp}
                            className="
                mt-8 flex justify-center gap-3
                lg:justify-start
              "
                        >
                            {socialLinks.map(({ name, href, icon: Icon }) => (
                                <motion.a
                                    key={name}
                                    href={href}
                                    target={name === "Email" ? undefined : "_blank"}
                                    rel={name === "Email" ? undefined : "noopener noreferrer"}
                                    aria-label={name}
                                    whileHover={{ y: reduceMotion ? 0 : -4 }}
                                    className="
                    flex h-11 w-11 items-center
                    justify-center rounded-xl
                    border border-slate-200
                    text-slate-600 transition-colors
                    hover:border-primary hover:text-primary
                    dark:border-slate-700
                    dark:text-slate-400
                    dark:hover:text-accent
                  "
                                >
                                    <Icon size={20} />
                                </motion.a>
                            ))}
                        </motion.div>
                    )}
                </motion.div>

                {/* Profile Illustration */}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: reduceMotion ? 1 : 0.85,
                    }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col items-center"
                >
                    <div className="
            relative flex aspect-square w-full
            max-w-[320px] items-center justify-center
            sm:max-w-[380px]
          ">
                        {/* Outer Ring */}
                        <div className="
              absolute inset-0 rounded-full
              border border-blue-500/20
            " />

                        {/* Rotating Ring */}
                        <motion.div
                            animate={reduceMotion ? {} : { rotate: 360 }}
                            transition={{
                                duration: 35,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="
                absolute inset-4 rounded-full
                border border-dashed border-blue-500/40
              "
                        />

                        {/* Inner Ring */}
                        <div className="
              absolute inset-8 rounded-full
              border border-blue-500/20
              bg-blue-500/5
            " />

                        {/* Profile Image or Initials */}
                        <div className="
              relative flex aspect-square w-[72%]
              items-center justify-center overflow-hidden
              rounded-full border border-blue-500/30
              bg-linear-to-br from-blue-100 to-blue-50
              shadow-2xl shadow-blue-500/10
              dark:from-slate-900 dark:to-blue-950
            ">
                            {personal.profileImage ? (
                                <img
                                    src={personal.profileImage}
                                    alt={personal.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span className="
                  text-7xl font-bold tracking-tight
                  text-primary sm:text-8xl
                  dark:text-accent
                ">
                                    {personal.initials}.
                                </span>
                            )}
                        </div>

                        {/* Orbiting Decorative Dot */}
                        <motion.div
                            animate={reduceMotion ? {} : { rotate: -360 }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="pointer-events-none absolute inset-0"
                            aria-hidden="true"
                        >
                            <span className="
                absolute top-0 left-1/2 h-3 w-3
                -translate-x-1/2 rounded-full
                bg-blue-500 shadow-lg shadow-blue-500/50
              " />
                        </motion.div>
                    </div>

                    {/* Prophetic Identity */}
                    <div className="mt-8 text-center">
                        <p className="
              text-xs font-semibold tracking-[0.35em]
              text-primary dark:text-accent
            ">
                            OVERCOMER
                        </p>

                        <p className="
              mt-3 text-sm italic
              text-slate-500 dark:text-slate-400
            ">
                            More than a conqueror.
                        </p>

                        <p className="
              mt-1 text-xs font-medium
              text-slate-500 dark:text-slate-400
            ">
                            {personal.faith.reference}
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.a
                href="#about"
                aria-label="Scroll to About section"
                animate={reduceMotion ? {} : { y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="
          absolute bottom-6 left-1/2 z-10
          hidden -translate-x-1/2
          text-slate-500 hover:text-primary
          dark:text-slate-400
          dark:hover:text-accent sm:block
        "
            >
                <ArrowDown size={22} />
            </motion.a>
        </section>
    );
}
