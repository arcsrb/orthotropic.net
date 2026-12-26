import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import rss from "@11ty/eleventy-plugin-rss";
import figures from "markdown-it-image-figures";

export default function (config) {
  config.addPassthroughCopy("src/assets");
  config.addWatchTarget("src/_includes/art");
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(rss);
  // Resizes photos and drops their metadata, including any GPS location.
  config.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [700, 1400],
    // Keeps portrait phone photos upright once their metadata is gone.
    fixOrientation: true,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 800px) 700px, 100vw" },
    },
  });
  config.amendLibrary("md", (md) => {
    md.set({ typographer: true });
    md.use(figures, { figcaption: "title" });
  });

  // Articles marked `draft: true` show in the local preview but are never published.
  config.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  config.addCollection("articles", (api) => api.getFilteredByGlob("src/articles/*.md").reverse());
  config.addFilter("longDate", (d) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  config.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));

  return {
    dir: { input: "src" },
    pathPrefix: process.env.BASE_PATH || "/",
    markdownTemplateEngine: "njk",
  };
}
