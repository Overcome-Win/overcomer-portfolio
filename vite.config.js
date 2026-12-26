import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const site = loadEnv(
    mode,
    ".",
    "VITE_SITE_URL"
  ).VITE_SITE_URL?.trim();

  const tags = [];

  if (site) {
    const url = new URL(site);

    if (
      url.protocol !== "https:" ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      throw new Error(
        "Use a root HTTPS address for VITE_SITE_URL."
      );
    }

    tags.push({
      tag: "link",
      attrs: {
        rel: "canonical",
        href: url.href,
      },
    });

    for (const [property, content] of [
      ["og:url", url.href],
      [
        "og:image",
        new URL(
          "images/projects/overcomer-portfolio.png",
          url
        ).href,
      ],
      ["og:image:alt", "Overcomer portfolio screenshot"],
    ]) {
      tags.push({
        tag: "meta",
        attrs: { property, content },
      });
    }
  }

  return {
    plugins: [
      react(),
      tailwindcss(),

      {
        name: "portfolio-metadata",
        transformIndexHtml: () => tags,
      },
    ],

    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: "react-core",
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },

              {
                name: "animation",
                test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/,
              },
            ],
          },
        },
      },
    },
  };
});