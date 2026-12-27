import { createBrowserRouter } from "react-router-dom";
import App from "./App.tsx";

export const router = createBrowserRouter([
  { path: "/", Component: App },
  // The component gallery exists only in dev: in a build this array is empty
  // and the import is dropped, so Gallery.tsx never ships.
  ...(import.meta.env.DEV
    ? [
        {
          path: "/gallery",
          lazy: async () => ({
            Component: (await import("./Gallery.tsx")).default,
          }),
        },
      ]
    : []),
]);
