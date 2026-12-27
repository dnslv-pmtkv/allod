import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// The component gallery exists only in dev: in a build this is null and the
// import is dropped, so Gallery.tsx never ships.
const Gallery = import.meta.env.DEV
  ? lazy(() => import("./Gallery.tsx"))
  : null;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {Gallery && window.location.pathname === "/gallery" ? (
      <Suspense>
        <Gallery />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
