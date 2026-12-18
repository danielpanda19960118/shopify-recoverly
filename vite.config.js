import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: Number(process.env.PORT || 3000),
    host: true,
    allowedHosts: [".trycloudflare.com"],
  },
  plugins: [
    remix({
      ignoredRouteFiles: ["**/.*"],
    }),
  ],
  build: {
    assetsInlineLimit: 0,
    // app/lib/core.cjs is CommonJS (shared with test/core.test.cjs via
    // require); let Rollup's CommonJS plugin handle its default export.
    commonjsOptions: {
      include: [/app\/lib\/core\.cjs$/, /node_modules/],
    },
  },
  optimizeDeps: {
    include: ["@shopify/app-bridge-react", "@shopify/polaris"],
  },
});
