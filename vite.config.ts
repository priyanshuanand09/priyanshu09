import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

const onNetlify = process.env.NETLIFY === "true" || process.env.NETLIFY_DEV === "true";

export default defineConfig({
  // Use a single deployment adapter when Netlify serves the TanStack routes.
  nitro: onNetlify ? false : undefined,
  plugins: onNetlify ? [netlify()] : [],
  tanstackStart: {
    // Keep the SSR error wrapper as the server entry.
    server: { entry: "server" },
  },
});
