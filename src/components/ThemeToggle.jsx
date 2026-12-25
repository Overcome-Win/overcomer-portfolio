
import { Sun, Moon } from "lucide-react";
import { motion } from "motion/react";

export default function ThemeToggle({ theme, toggleTheme }) {
    const isDark = theme === "dark";

    return (
        <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="
        flex h-10 w-10 items-center justify-center
        rounded-xl border border-slate-200
        bg-white text-slate-700
        transition-colors duration-300
        hover:border-primary hover:text-primary
        dark:border-slate-700 dark:bg-slate-900
        dark:text-accent
      "
        >
            <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
            >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.span>
        </motion.button>
    );
}
