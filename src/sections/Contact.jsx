import { useState } from "react";

import {
    Download,
    ExternalLink,
    LoaderCircle,
    Mail,
    Send,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import SocialLinks from "../components/SocialLinks";

import { personal } from "../data/personal";

import {
    endpoint,
    sendMessage,
} from "../contact.mjs";

const formId =
    import.meta.env.VITE_FORMSPREE_ID?.trim();

const connected = Boolean(endpoint(formId));

const resume =
    personal.resume || "/documents/resume.pdf";

const inputStyle = `
  mt-2 w-full rounded-xl
  border border-slate-300
  bg-white px-4 py-3
  text-base font-normal
  text-slate-900
  transition-colors duration-300
  placeholder:text-slate-400
  focus:border-primary
  focus:outline-2
  focus:outline-blue-500
  dark:border-slate-700
  dark:bg-dark
  dark:text-white
  dark:placeholder:text-slate-500
`;

const buttonStyle = `
  inline-flex min-h-12
  items-center justify-center
  gap-2 rounded-xl
  bg-primary px-5 py-3
  text-sm font-semibold
  text-white shadow-lg
  shadow-blue-500/15
  transition-colors duration-300
  hover:bg-blue-700
  disabled:cursor-not-allowed
  disabled:opacity-60
`;

export default function Contact() {
    const [status, setStatus] = useState("idle");

    const [notice, setNotice] = useState("");

    const busy = status === "sending";

    async function handleSubmit(event) {
        event.preventDefault();

        if (!connected || busy) {
            return;
        }

        const form = event.currentTarget;

        const data = new FormData(form);

        setStatus("sending");
        setNotice("Sending your message...");

        try {
            await sendMessage(formId, data);

            form.reset();

            setStatus("success");

            setNotice(
                "Thank you for reaching out! Your message has been submitted successfully."
            );
        } catch (error) {
            setStatus("error");

            setNotice(
                error.message ||
                "Something went wrong. Please try again."
            );
        }
    }

    return (
        <section
            id="contact"
            className="
        relative overflow-hidden
        bg-white px-6 py-24
        transition-colors duration-300
        lg:px-12 lg:py-32
        dark:bg-slate-900
      "
        >
            {/* Decorative Background */}
            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          -right-32 top-20
          h-96 w-96 rounded-full
          bg-blue-500/5 blur-[120px]
        "
            />

            <div className="relative mx-auto max-w-6xl">
                {/* Section Heading */}
                <SectionTitle
                    label="Contact"
                    title="Get In"
                    highlight="Touch."
                    description="Have a project in mind, a question, or an opportunity? I'd love to hear from you."
                />

                <div
                    className="
            grid items-start gap-12
            lg:grid-cols-[4fr_5fr]
            lg:gap-20
          "
                >
                    {/* Contact Information */}
                    <div className="min-w-0 space-y-7">
                        <h3
                            className="
                text-3xl font-bold
                tracking-tight
                text-slate-900
                dark:text-white
              "
                        >
                            Let's work{" "}
                            <span className="text-primary dark:text-accent">
                                together.
                            </span>
                        </h3>

                        <p
                            className="
                max-w-md leading-8
                text-slate-600
                dark:text-slate-400
              "
                        >
                            I'm interested in opportunities to
                            collaborate, learn, and build meaningful
                            applications through technology.
                        </p>

                        {/* Email Address */}
                        {personal.email && (
                            <a
                                href={`mailto:${personal.email}`}
                                className="
                  flex items-center gap-4
                  font-medium text-primary
                  dark:text-accent
                "
                            >
                                <div
                                    className="
                    flex h-12 w-12
                    shrink-0 items-center
                    justify-center rounded-xl
                    bg-blue-100
                    dark:bg-blue-950
                  "
                                >
                                    <Mail size={22} />
                                </div>

                                <span className="break-all">
                                    {personal.email}
                                </span>
                            </a>
                        )}

                        {/* Social Links */}
                        <SocialLinks />

                        {/* Resume Section */}
                        <div
                            className="
                border-t border-slate-200
                pt-7 dark:border-slate-700
              "
                        >
                            <h3
                                className="
                  text-xl font-semibold
                  text-slate-900
                  dark:text-white
                "
                            >
                                {personal.name}
                            </h3>

                            <p
                                className="
                  mt-2 text-sm
                  text-slate-600
                  dark:text-slate-400
                "
                            >
                                {personal.role} · Résumé · PDF
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-5">
                                {/* Download Resume */}
                                <a
                                    href={resume}
                                    download="Ken-Felongco-Resume.pdf"
                                    className={buttonStyle}
                                >
                                    <Download size={18} />
                                    Download Résumé
                                </a>

                                {/* Preview Resume */}
                                <a
                                    href={resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                    inline-flex items-center
                    gap-2 text-sm
                    font-semibold
                    text-primary
                    hover:underline
                    dark:text-accent
                  "
                                >
                                    Preview PDF

                                    <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        aria-label="Contact Ken"
                        aria-busy={busy}
                        className="
              rounded-3xl border
              border-slate-200
              bg-light p-5
              shadow-xl shadow-slate-200/30
              sm:p-8
              dark:border-slate-700
              dark:bg-dark
              dark:shadow-none
            "
                    >
                        <h3
                            className="
                mb-6 text-2xl
                font-bold
                text-slate-900
                dark:text-white
              "
                        >
                            Send a Message
                        </h3>

                        <fieldset
                            disabled={busy || !connected}
                            className="
                grid min-w-0 gap-5
                text-sm font-medium
                sm:grid-cols-2
              "
                        >
                            {/* Name */}
                            <label>
                                Your Name

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your full name"
                                    autoComplete="name"
                                    maxLength={100}
                                    className={inputStyle}
                                    required
                                />
                            </label>

                            {/* Email */}
                            <label>
                                Email Address

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    maxLength={254}
                                    className={inputStyle}
                                    required
                                />
                            </label>

                            {/* Subject */}
                            <label className="sm:col-span-2">
                                Subject

                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="What is this about?"
                                    maxLength={150}
                                    className={inputStyle}
                                    required
                                />
                            </label>

                            {/* Message */}
                            <label className="sm:col-span-2">
                                Message

                                <textarea
                                    name="message"
                                    placeholder="Tell me about your project..."
                                    rows={6}
                                    maxLength={4000}
                                    className={inputStyle}
                                    required
                                />
                            </label>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className={`${buttonStyle} sm:col-span-2`}
                            >
                                {busy ? (
                                    <LoaderCircle
                                        size={18}
                                        className="motion-safe:animate-spin"
                                    />
                                ) : (
                                    <Send size={18} />
                                )}

                                {busy ? "Sending..." : "Send Message"}
                            </button>
                        </fieldset>

                        {/* Form Information */}
                        <p
                            className="
                mt-4 text-xs leading-5
                text-slate-500
                dark:text-slate-400
              "
                        >
                            {connected
                                ? "All fields are required. Formspree processes your details so I can reply by email."
                                : "The contact form is currently offline. Please use the email link."}
                        </p>

                        {/* Submission Feedback */}
                        <div
                            role="status"
                            aria-live="polite"
                            className={`
                mt-4 flex items-start
                gap-2 text-sm font-medium
                ${status === "error"
                                    ? "text-red-600 dark:text-red-400"
                                    : status === "success"
                                        ? "text-emerald-700 dark:text-emerald-400"
                                        : "text-primary dark:text-accent"
                                }
              `}
                        >
                            {status === "success" && (
                                <CheckCircle2
                                    size={19}
                                    className="shrink-0"
                                />
                            )}

                            {status === "error" && (
                                <AlertCircle
                                    size={19}
                                    className="shrink-0"
                                />
                            )}

                            {notice}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}