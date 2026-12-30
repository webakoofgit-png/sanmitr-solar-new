import { readFileSync, writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "./router";

// Render the landing page at build time. Forms on other routes may depend on navigation state.
const router = createMemoryRouter(routes, { initialEntries: ["/"] });
const markup = renderToString(<RouterProvider router={router} />);
router.dispose();
const file = "dist/index.html";
const template = readFileSync(file, "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root) || !markup.includes("solar-compare-hero")) {
  throw new Error("Could not render the homepage");
}
writeFileSync(
  file,
  template.replace(root, () => '<div id="root">' + markup + "</div>"),
);
