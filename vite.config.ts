import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";

const appVersion = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")).version as string;

export default defineConfig({
  base: process.env.VITE_BASE || "/",
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      integration: {
        beforeBuildServiceWorker(options) {
          const entries = options.workbox.additionalManifestEntries;
          if (!entries) return;
          options.workbox.additionalManifestEntries = entries.filter((entry) => {
            const url = typeof entry === "string" ? entry : entry.url;
            return !url.endsWith("manifest.webmanifest");
          });
        },
      },
      includeAssets: ["favicon.svg", "apple-touch-icon.png", "icons/*.png"],
      manifest: {
        name: "Little Chef's Kitchen",
        short_name: "Little Chef",
        description: "Toddler recipes for a 17-month-old, saved on your phone.",
        lang: "en",
        start_url: ".",
        scope: ".",
        display: "standalone",
        background_color: "#fbf3e8",
        theme_color: "#e8876a",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        // Shell and manifest stay out of the precache so a navigation can prefer the network.
        globPatterns: ["**/*.{js,css,svg,png,webp,ico,woff2}"],
        globIgnores: ["**/steps/**"],
        navigateFallback: undefined,
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        importScripts: ["sw-reload.js"],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "little-chef-pages",
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.pathname.endsWith("/manifest.webmanifest"),
            handler: "NetworkFirst",
            options: {
              cacheName: "little-chef-meta",
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 2, maxAgeSeconds: 60 * 60 * 24 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.pathname.includes("/steps/") && url.pathname.endsWith(".webp"),
            handler: "CacheFirst",
            options: {
              cacheName: "little-chef-steps",
              expiration: { maxEntries: 160, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
    {
      name: "spa-404",
      apply: "build",
      closeBundle() {
        const index = resolve("dist/index.html");
        if (existsSync(index)) copyFileSync(index, resolve("dist/404.html"));
      },
    },
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
