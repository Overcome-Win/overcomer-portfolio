import { FaNodeJs } from "react-icons/fa";

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGitAlt,
    FaGithub,
} from "react-icons/fa";

import {
    SiTailwindcss,
    SiFlutter,
    SiDart,
} from "react-icons/si";

import { BiLogoVisualStudio } from "react-icons/bi";

export const skillCategories = [
    {
        id: "all",
        label: "All Skills",
    },
    {
        id: "frontend",
        label: "Frontend",
    },
    {
        id: "tools",
        label: "Development Tools",
    },
    {
        id: "learning",
        label: "Currently Learning",
    },
    {
        id: "backend",
        label: "Backend",
    },
];

export const skills = [
    // FRONTEND DEVELOPMENT

    {
        id: "html",
        name: "HTML",
        category: "frontend",
        type: "Markup Language",
        icon: FaHtml5,
        color: "#E34F26",
        description:
            "Structuring web pages with meaningful and semantic HTML elements.",
        learning: false,
    },

    {
        id: "css",
        name: "CSS",
        category: "frontend",
        type: "Styling Language",
        icon: FaCss3Alt,
        color: "#1572B6",
        description:
            "Styling web interfaces and creating responsive layouts.",
        learning: false,
    },

    {
        id: "javascript",
        name: "JavaScript",
        category: "frontend",
        type: "Programming Language",
        icon: FaJs,
        color: "#F7DF1E",
        description:
            "Adding interactivity, application logic, and dynamic behavior to websites.",
        learning: false,
    },

    {
        id: "react",
        name: "React",
        category: "frontend",
        type: "JavaScript Library",
        icon: FaReact,
        color: "#61DAFB",
        description:
            "Building interactive user interfaces with reusable components.",
        learning: false,
    },

    {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "frontend",
        type: "CSS Framework",
        icon: SiTailwindcss,
        color: "#06B6D4",
        description:
            "Creating responsive and consistent designs using utility classes.",
        learning: false,
    },

    // DEVELOPMENT TOOLS

    {
        id: "git",
        name: "Git",
        category: "tools",
        type: "Version Control",
        icon: FaGitAlt,
        color: "#F05032",
        description:
            "Tracking source code changes and managing project versions.",
        learning: false,
    },

    {
        id: "github",
        name: "GitHub",
        category: "tools",
        type: "Development Platform",
        icon: FaGithub,
        color: "#181717",
        description:
            "Hosting repositories, managing source code, and sharing projects.",
        learning: false,
    },

    {
        id: "vscode",
        name: "VS Code",
        category: "tools",
        type: "Code Editor",
        icon: BiLogoVisualStudio,
        color: "#007ACC",
        description:
            "Writing, organizing, and debugging application source code.",
        learning: false,
    },

    // CURRENTLY LEARNING

    {
        id: "flutter",
        name: "Flutter",
        category: "learning",
        type: "UI Toolkit",
        icon: SiFlutter,
        color: "#02569B",
        description:
            "Learning to build cross-platform applications from a single codebase.",
        learning: true,
    },

    {
        id: "dart",
        name: "Dart",
        category: "learning",
        type: "Programming Language",
        icon: SiDart,
        color: "#0175C2",
        description:
            "Exploring programming concepts and application development with Dart.",
        learning: true,
    },

    {
        id: "nodejs",
        name: "Node.js",
        category: "backend",
        type: "JavaScript Runtime",
        icon: FaNodeJs,
        color: "#339933",
        description:
            "Building server-side applications using JavaScript.",
        learning: false,
    },
];
