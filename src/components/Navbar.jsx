
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Faith", href: "#faith" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar({ theme, toggleTheme }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () =>
            window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`
        fixed top-0 left-0 z-50 w-full
        transition-all duration-300
        ${scrolled || isOpen
                    ? "border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-dark/90"
                    : "bg-transparent"
                }
      `}
        >
            <nav
                aria-label="Main navigation"
                className="
          mx-auto flex h-20 max-w-7xl
          items-center justify-between px-6 lg:px-12
        "
            >
                {/* Brand Logo */}
                <a
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="flex flex-col"
                >
                    <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        KF<span className="text-primary dark:text-accent">.</span>
                    </span>

                    <span className="text-[9px] font-semibold tracking-[0.2em] text-primary dark:text-accent">
                        OVERCOMER
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="
                group relative text-sm font-medium
                text-slate-600 transition-colors
                hover:text-primary dark:text-slate-300
                dark:hover:text-accent
              "
                        >
                            {link.name}

                            <span className="
                absolute -bottom-1 left-0 h-0.5 w-0
                bg-primary transition-all duration-300
                group-hover:w-full dark:bg-accent
              " />
                        </a>
                    ))}
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center gap-3">
                    <ThemeToggle
                        theme={theme}
                        toggleTheme={toggleTheme}
                    />

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        className="
              flex h-10 w-10 items-center justify-center
              rounded-lg text-slate-700
              dark:text-white lg:hidden
            "
                    >
                        {isOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="
              overflow-hidden border-t border-slate-200
              bg-white dark:border-slate-800
              dark:bg-dark lg:hidden
            "
                    >
                        <div className="flex flex-col gap-2 px-6 py-5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="
                    rounded-lg px-4 py-3 text-sm font-medium
                    text-slate-700 transition-colors
                    hover:bg-blue-50 hover:text-primary
                    dark:text-slate-300
                    dark:hover:bg-slate-800
                    dark:hover:text-accent
                  "
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
