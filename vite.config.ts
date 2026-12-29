import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL } from "./src/content.ts";

// The site URL lives in src/content.ts. This plugin fills it into index.html
// for the Open Graph tags, the X card tags and the canonical link.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "verigatex-site-url",
      transformIndexHtml(html) {
        return html.replaceAll("__SITE_URL__", SITE_URL.replace(/\/+$/, ""));
      },
    },
  ],
});
