import {
    lazy,
    Suspense,
    useRef,
} from "react";

import {
    useInView,
    useReducedMotion,
} from "motion/react";

const Canvas = lazy(() =>
    import("./ParticleCanvas").catch(() => ({
        default: () => null,
    }))
);

export default function AnimatedBackground({ theme }) {
    const ref = useRef(null);

    const visible = useInView(ref);

    const reduced = useReducedMotion();

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="
        pointer-events-none
        absolute inset-0
      "
        >
            {visible &&
                !reduced &&
                !navigator.connection?.saveData && (
                    <Suspense fallback={null}>
                        <Canvas theme={theme} />
                    </Suspense>
                )}
        </div>
    );
}