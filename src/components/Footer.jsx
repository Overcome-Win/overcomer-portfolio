import { ArrowUp } from "lucide-react";
import { personal } from "../data/personal";
import SocialLinks from "./SocialLinks";

const navigation = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Faith",
    "Contact",
];

export default function Footer() {
    return (
        <footer
            className="
        relative border-t border-slate-200
        bg-light px-6 py-12
        transition-colors duration-300
        lg:px-12
        dark:border-slate-800
        dark:bg-dark
      "
        >
            <div className="mx-auto max-w-7xl">
                {/* Main Footer Content */}
                <div
                    className="
            flex flex-col items-center
            justify-between gap-10
            text-center
            lg:flex-row lg:text-left
          "
                >
                    {/* Personal Branding */}
                    <div>
                        <a
                            href="#home"
                            className="
                inline-flex items-center
                gap-3 font-bold
              "
                        >
                            <span
                                className="
                  text-3xl text-slate-900
                  dark:text-white
                "
                            >
                                {personal.initials}

                                <span
                                    className="
                    text-primary dark:text-accent
                  "
                                >
                                    .
                                </span>
                            </span>

                            <span
                                className="
                  text-xs font-semibold uppercase
                  tracking-[0.25em]
                  text-primary dark:text-accent
                "
                            >
                                {personal.brand}
                            </span>
                        </a>

                        <p
                            className="
                mt-4 max-w-sm text-sm
                leading-7 text-slate-600
                dark:text-slate-400
              "
                        >
                            {personal.tagline}
                        </p>
                    </div>

                    {/* Quick Navigation */}
                    <nav
                        aria-label="Footer navigation"
                        className="
              flex flex-wrap items-center
              justify-center gap-x-5 gap-y-3
              text-sm font-medium
              text-slate-600 dark:text-slate-300
            "
                    >
                        {navigation.map((label) => (
                            <a
                                key={label}
                                href={`#${label.toLowerCase()}`}
                                className="
                  transition-colors
                  hover:text-primary
                  dark:hover:text-accent
                "
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    {/* Social Media */}
                    <SocialLinks />
                </div>

                {/* Copyright */}
                <div
                    className="
            mt-10 flex flex-col
            items-center justify-between
            gap-5 border-t border-slate-200
            pt-7 text-center text-sm
            text-slate-500
            sm:flex-row
            dark:border-slate-800
            dark:text-slate-400
          "
                >
                    <div>
                        <p>
                            &copy; {new Date().getFullYear()}{" "}
                            {personal.name}. All rights reserved.
                        </p>

                        <p className="mt-2 text-xs">
                            Overcoming through faith.{" "}
                            {personal.faith.reference}
                        </p>
                    </div>

                    {/* Back to Top */}
                    <a
                        href="#home"
                        className="
              group inline-flex items-center
              gap-2 rounded-xl
              border border-blue-200
              px-4 py-3 font-medium
              text-primary
              transition-colors duration-300
              hover:bg-blue-50
              dark:border-blue-900
              dark:text-accent
              dark:hover:bg-blue-950
            "
                    >
                        Back to top

                        <ArrowUp
                            size={17}
                            className="
                transition-transform
                group-hover:-translate-y-1
              "
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}