import { MotionConfig } from "motion/react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Faith from "./sections/Faith";
import Contact from "./sections/Contact";

import useTheme from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="
          min-h-screen bg-light
          text-slate-900
          dark:bg-dark dark:text-white
        "
      >
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main>
          <Hero theme={theme} />

          <About />

          <Skills />

          <Projects />

          <Faith />

          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}