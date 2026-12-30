import { pageInfo } from "./src/lib/page-info";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const siteUrl = new URL(
    loadEnv(mode, process.cwd())["VITE_SITE_URL"] || "https://sanmitrasolar.com",
  ).origin;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-url",
        enforce: "post",
        writeBundle(options) {
          const dir = options.dir ?? "dist";
          const html = readFileSync(join(dir, "index.html"), "utf8");
          for (const [path, meta] of Object.entries(pageInfo)) {
            const file = join(dir, path === "/" ? "index.html" : path.slice(1) + ".html");
            mkdirSync(dirname(file), { recursive: true });
            const title = meta.title + " | Sanmitra Solar";
            const page = html
              .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
              .replace(
                /((?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/g,
                "$1" + title,
              )
              .replace(
                /((?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g,
                "$1" + meta.description,
              )
              .replace(
                /(rel="canonical" href="|property="og:url" content=")[^"]*/g,
                "$1" + siteUrl + path,
              );
            const extra =
              path === "/404"
                ? '<meta name="robots" content="noindex">'
                : path === "/"
                  ? '<link rel="preload" as="image" fetchpriority="high" imagesrcset="/lumen/home-before-960.webp 960w, /lumen/home-before-1680.webp 1680w" imagesizes="100vw"><link rel="preload" as="image" href="/lumen/before-cutout.webp" fetchpriority="high">'
                  : "";
            writeFileSync(file, page.replace("</head>", extra + "</head>"));
          }
        },
        transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl),
      },
    ],
    define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl) },
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  };
});
