import { MotionConfig } from "motion/react";

import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Faith from "./sections/Faith";

import useTheme from "./hooks/useTheme";
import { personal } from "./data/personal";

function ComingSoon({ id, title, alternate = false }) {
  return (
    <section
      id={id}
      className={`
        flex min-h-[50vh]
        items-center justify-center
        px-6 py-24
        ${alternate
          ? "bg-white dark:bg-slate-900"
          : "bg-light dark:bg-dark"
        }
      `}
    >
      <div className="text-center">
        <p
          className="
            mb-3 text-xs font-semibold
            uppercase tracking-[0.3em]
            text-primary dark:text-accent
          "
        >
          Coming Soon
        </p>

        <h2
          className="
            text-3xl font-bold
            text-slate-900
            sm:text-4xl dark:text-white
          "
        >
          {title}
        </h2>

        <div
          className="
            mx-auto mt-5 h-1 w-12
            rounded-full bg-primary
          "
        />
      </div>
    </section>
  );
}

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="
          min-h-screen bg-light
          text-slate-900
          transition-colors duration-300
          dark:bg-dark dark:text-white
        "
      >
        {/* Navigation */}
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main>
          {/* Phase 4 — Hero */}
          <Hero theme={theme} />

          {/* Phase 5 — About */}
          <About />

          {/* Phase 6 — Skills */}
          <ComingSoon
            id="skills"
            title="My Skills"
          />

          {/* Phase 7 — Projects */}
          <ComingSoon
            id="projects"
            title="My Projects"
            alternate
          />

          {/* Phase 5 — Faith */}
          <Faith />

          {/* Phase 8 — Contact */}
          <ComingSoon
            id="contact"
            title="Get In Touch"
            alternate
          />
        </main>

        {/* Temporary Footer */}
        <footer
          className="
            border-t border-slate-200
            bg-light px-6 py-8
            text-center text-sm
            text-slate-500
            dark:border-slate-800
            dark:bg-dark dark:text-slate-400
          "
        >
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {personal.name}. All rights reserved.
          </p>

          <p className="mt-2">
            Built with purpose. Overcoming through faith.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;