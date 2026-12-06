import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes asset paths relative, so the build works from any
// GitHub Pages path (https://<user>.github.io/<repo>/) without configuring the repo name.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
