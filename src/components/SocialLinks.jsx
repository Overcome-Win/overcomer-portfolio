import {
    FaGithub,
    FaLinkedin,
    FaFacebook,
} from "react-icons/fa";

import { personal } from "../data/personal";

const socialLinks = [
    {
        name: "GitHub",
        url: personal.github,
        icon: FaGithub,
    },
    {
        name: "LinkedIn",
        url: personal.linkedin,
        icon: FaLinkedin,
    },
    {
        name: "Facebook",
        url: personal.facebook,
        icon: FaFacebook,
    },
].filter((link) => /^https:\/\//i.test(link.url || ""));

export default function SocialLinks() {
    if (socialLinks.length === 0) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map(({ name, url, icon: Icon }) => (
                <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="
            flex h-11 w-11 items-center
            justify-center rounded-xl
            border border-slate-300
            bg-white text-slate-600
            transition-all duration-300
            hover:-translate-y-1
            hover:border-primary
            hover:bg-blue-50
            hover:text-primary
            dark:border-slate-700
            dark:bg-slate-900
            dark:text-slate-300
            dark:hover:border-accent
            dark:hover:bg-blue-950
            dark:hover:text-accent
          "
                >
                    <Icon size={20} aria-hidden="true" />
                </a>
            ))}
        </div>
    );
}