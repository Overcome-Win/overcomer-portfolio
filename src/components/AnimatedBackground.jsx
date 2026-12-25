import { useMemo } from "react";
import Particles, {
    ParticlesProvider,
} from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";
import { useReducedMotion } from "motion/react";

const particlesInit = async (engine) => {
    await loadSlim(engine);
};

export default function AnimatedBackground({ theme }) {
    const reduceMotion = useReducedMotion();

    const options = useMemo(() => {
        const particleColor =
            theme === "dark" ? "#60a5fa" : "#2563eb";

        return {
            fullScreen: {
                enable: false,
            },

            background: {
                color: {
                    value: "transparent",
                },
            },

            fpsLimit: 60,

            particles: {
                number: {
                    value: 45,
                    density: {
                        enable: true,
                    },
                },

                color: {
                    value: particleColor,
                },

                links: {
                    enable: true,
                    color: particleColor,
                    distance: 140,
                    opacity: 0.15,
                    width: 1,
                },

                move: {
                    enable: !reduceMotion,
                    speed: 0.7,
                    direction: "none",
                    random: false,
                    straight: false,

                    outModes: {
                        default: "out",
                    },
                },

                opacity: {
                    value: {
                        min: 0.1,
                        max: 0.4,
                    },
                },

                size: {
                    value: {
                        min: 1,
                        max: 3,
                    },
                },

                shape: {
                    type: "circle",
                },
            },

            interactivity: {
                events: {
                    onHover: {
                        enable: false,
                    },

                    onClick: {
                        enable: false,
                    },
                },
            },

            detectRetina: true,
        };
    }, [theme, reduceMotion]);

    return (
        <div
            aria-hidden="true"
            className="
        pointer-events-none
        absolute inset-0
        z-0 overflow-hidden
      "
        >
            <ParticlesProvider init={particlesInit}>
                <Particles
                    id="overcomer-particles"
                    options={options}
                    className="absolute inset-0 h-full w-full"
                />
            </ParticlesProvider>
        </div>
    );
}