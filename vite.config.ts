/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths: the site works from any folder (GitHub Pages serves it under /<repo>/). Routes are hash-based.
  base: "./",
  plugins: [react(), tailwindcss()],
  // Pre-bundle everything lazy chapters import, so the dev server never re-optimizes mid-session
  // (that produces two copies of React and "Invalid hook call").
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
      "@react-three/postprocessing",
      "postprocessing",
      "d3",
      "motion/react",
      "gsap",
      "gsap/ScrollTrigger",
      "lenis",
      "lucide-react",
      "@radix-ui/react-slider",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "clsx",
      "tailwind-merge", "katex", "@uiw/react-codemirror", "@codemirror/lang-python", "@codemirror/view", "@codemirror/state", "@codemirror/language", "@lezer/highlight",
    ],
  },
  resolve: { dedupe: ["react", "react-dom", "three"] },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // The 3D chunk is large but only loads with the desktop hero and the cargo hold.
        // Keep heavy libraries in their own cacheable chunks; three only loads with the hero scene.
        manualChunks(id: string) {
          if (/node_modules[\\/](three|@react-three|postprocessing|maath|three-stdlib)/.test(id)) return "three";
          if (/node_modules[\\/](d3|d3-[a-z-]+)[\\/]/.test(id)) return "d3";
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
          if (/node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return "motion";
          if (/node_modules[\\/](gsap|lenis)[\\/]/.test(id)) return "scroll";
          if (/node_modules[\\/]katex[\\/]/.test(id)) return "katex";
          return undefined;
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
    // Labs render large SVGs in jsdom; give slow or busy machines room.
    testTimeout: 30_000,
  },
});
