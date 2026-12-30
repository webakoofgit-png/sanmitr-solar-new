import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./router";
import "./styles.css";

const root = document.getElementById("root")!;
const app = <RouterProvider router={createBrowserRouter(routes)} />;
if (root.hasChildNodes() && window.location.pathname === "/") {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
