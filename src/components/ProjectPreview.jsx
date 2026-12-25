import { useState } from "react";
import { Code2 } from "lucide-react";

export default function ProjectPreview({ project }) {
    const [failedImage, setFailedImage] = useState("");

    const showImage =
        project.image && failedImage !== project.image;

    if (showImage) {
        return (
            <div
                className="
          aspect-video w-full
          overflow-hidden rounded-2xl
          border border-slate-200
          bg-slate-100
          dark:border-slate-700
          dark:bg-slate-800
        "
            >
                <img
                    src={project.image}
                    alt={`${project.title} website screenshot`}
                    loading="lazy"
                    onError={() => setFailedImage(project.image)}
                    className="
            h-full w-full object-cover object-top
            transition-transform duration-700
            group-hover:scale-105
          "
                />
            </div>
        );
    }

    return (
        <div
            role="img"
            aria-label={`Illustration of ${project.title}`}
            className="
        relative flex aspect-video w-full
        items-center justify-center
        overflow-hidden rounded-2xl
        border border-blue-200/50
        bg-linear-to-br
        from-blue-100 via-blue-50 to-slate-100
        p-4 sm:p-7
        dark:border-blue-900/50
        dark:from-blue-950
        dark:via-slate-900
        dark:to-dark
      "
        >
            {/* Background Glow */}
            <div
                className="
          absolute top-0 right-0
          h-48 w-48 rounded-full
          bg-blue-500/20 blur-3xl
        "
            />

            {/* Mini Browser Window */}
            <div
                className="
          relative w-full overflow-hidden
          rounded-xl border border-slate-700
          bg-[#080f20]
          shadow-2xl shadow-blue-950/30
          transition-transform duration-500
          group-hover:-translate-y-1
        "
            >
                {/* Browser Toolbar */}
                <div
                    className="
            flex items-center gap-1.5
            border-b border-slate-700/60
            bg-slate-900 px-3 py-2
          "
                >
                    <span className="h-2 w-2 rounded-full bg-red-400" />

                    <span className="h-2 w-2 rounded-full bg-yellow-400" />

                    <span className="h-2 w-2 rounded-full bg-green-400" />

                    <div
                        className="
              ml-2 flex grow justify-center
              rounded-md bg-slate-800
              px-2 py-1
            "
                    >
                        <span className="truncate text-[8px] text-slate-400">
                            {project.title}
                        </span>
                    </div>
                </div>

                {/* Overcomer Illustration */}
                {project.id === "overcomer-portfolio" ? (
                    <div className="relative overflow-hidden p-4 sm:p-6">
                        {/* Mini Navbar */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-white">
                                KF<span className="text-blue-400">.</span>
                            </span>

                            <div className="flex gap-2">
                                <span className="h-1 w-5 rounded bg-slate-600" />
                                <span className="h-1 w-5 rounded bg-slate-600" />
                                <span className="h-1 w-5 rounded bg-slate-600" />
                            </div>
                        </div>

                        {/* Mini Hero Section */}
                        <div className="mt-4 flex items-center justify-between gap-3">
                            <div>
                                <p
                                    className="
                    text-[8px] font-medium
                    tracking-widest text-blue-400
                  "
                                >
                                    OVERCOMER
                                </p>

                                <p
                                    className="
                    mt-1 text-sm font-bold
                    text-white sm:text-xl
                  "
                                >
                                    Ken Felongco.
                                </p>

                                <p
                                    className="
                    mt-1 text-[9px]
                    text-blue-400 sm:text-xs
                  "
                                >
                                    Software Developer
                                </p>

                                <div className="mt-3 space-y-1.5">
                                    <div className="h-1 w-20 rounded bg-slate-600" />
                                    <div className="h-1 w-16 rounded bg-slate-700" />
                                </div>

                                <div
                                    className="
                    mt-3 h-4 w-16
                    rounded bg-blue-600
                  "
                                />
                            </div>

                            {/* Mini Profile Illustration */}
                            <div
                                className="
                  flex aspect-square w-[36%]
                  max-w-32 items-center justify-center
                  rounded-full border
                  border-dashed border-blue-400/50
                  bg-blue-500/5 p-2
                "
                            >
                                <div
                                    className="
                    flex aspect-square w-full
                    items-center justify-center
                    rounded-full
                    border border-blue-500/30
                    bg-blue-950
                  "
                                >
                                    <span
                                        className="
                      text-xl font-bold
                      text-blue-400 sm:text-3xl
                    "
                                    >
                                        KF.
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center p-10">
                        <Code2 size={42} className="text-blue-400" />

                        <p className="mt-4 text-center font-semibold text-white">
                            {project.title}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}