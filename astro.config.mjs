// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://yuqing-tham.github.io",
  base: "/a-seed-a-forest",
  trailingSlash: "always",

  vite: {
    plugins: [tailwindcss()],
  },
});