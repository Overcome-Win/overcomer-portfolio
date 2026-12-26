import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    motion,
    useScroll,
} from "motion/react";

import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Faith",
    "Contact",
];

export default function Navbar({
    theme,
    toggleTheme,
}) {
    const [open, setOpen] = useState(false);

    const [active, setActive] = useState("home");

    const menu = useRef(null);

    const { scrollYProgress } = useScroll({
        trackContentSize: true,
    });

    useEffect(() => {
        const sections = links.map((label) =>
            document.getElementById(label.toLowerCase())
        );

        function update() {
            const end =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 2;

            const current = sections
                .filter(
                    (section) =>
                        section &&
                        section.getBoundingClientRect().top <= 100
                )
                .at(-1);

            setActive(
                end ? "contact" : current?.id || "home"
            );
        }

        function resize() {
            if (window.innerWidth >= 1024) {
                setOpen(false);
            }

            update();
        }

        const observer = new ResizeObserver(update);

        observer.observe(document.body);

        window.addEventListener("scroll", update, {
            passive: true,
        });

        window.addEventListener("resize", resize);

        return () => {
            observer.disconnect();

            window.removeEventListener("scroll", update);

            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <header
            className="
        fixed inset-x-0 top-0 z-50
        bg-white/95 backdrop-blur-xl
        dark:bg-dark/95
      "
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    setOpen(false);
                }
            }}
            onKeyDown={(event) => {
                if (open && event.key === "Escape") {
                    setOpen(false);
                    menu.current.focus();
                }
            }}
        >
            <nav
                aria-label="Main"
                className="
          mx-auto flex h-20
          max-w-7xl items-center
          justify-between px-6 lg:px-12
        "
            >
                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setOpen(false)}
                    className="flex flex-col"
                >
                    <strong className="text-3xl">
                        KF
                        <span className="text-primary dark:text-accent">
                            .
                        </span>
                    </strong>

                    <span
                        className="
              text-[9px] tracking-widest
              text-primary dark:text-accent
            "
                    >
                        OVERCOMER
                    </span>
                </a>

                {/* Theme and Mobile Controls */}
                <div className="flex items-center gap-3 lg:order-last">
                    <ThemeToggle
                        theme={theme}
                        toggleTheme={toggleTheme}
                    />

                    <button
                        ref={menu}
                        type="button"
                        aria-controls="site-menu"
                        aria-expanded={open}
                        aria-label={
                            open ? "Close menu" : "Open menu"
                        }
                        onClick={() => setOpen((value) => !value)}
                        className="
              grid size-11
              place-items-center lg:hidden
            "
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Navigation Links */}
                <div
                    id="site-menu"
                    className={`
            ${open ? "flex" : "hidden"}
            absolute inset-x-0 top-full
            max-h-[calc(100dvh-5rem)]
            flex-col overflow-auto
            bg-white p-5
            dark:bg-dark
            lg:static lg:flex
            lg:max-h-none lg:flex-row
            lg:gap-6 lg:bg-transparent
            lg:p-0 lg:dark:bg-transparent
          `}
                >
                    {links.map((label) => {
                        const id = label.toLowerCase();

                        return (
                            <a
                                key={id}
                                href={"#" + id}
                                onClick={() => setOpen(false)}
                                aria-current={
                                    active === id
                                        ? "location"
                                        : undefined
                                }
                                className={`
                  py-3 text-sm font-medium
                  hover:text-primary
                  dark:hover:text-accent
                  ${active === id
                                        ? `
                        text-primary underline
                        underline-offset-8
                        dark:text-accent
                      `
                                        : ""
                                    }
                `}
                            >
                                {label}
                            </a>
                        );
                    })}
                </div>
            </nav>

            {/* Scroll Progress Indicator */}
            <motion.div
                aria-hidden="true"
                style={{
                    scaleX: scrollYProgress,
                }}
                className="
          absolute inset-x-0 bottom-0
          h-0.5 origin-left
          bg-primary dark:bg-accent
        "
            />
        </header>
    );
}