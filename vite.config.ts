import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import { peerDependencies } from "./package.json";

export default defineConfig({
  build: {
    lib: {
      entry: "./src/index.ts", // Specifies the entry point for building the library.
      name: "vite-react-ts-button", // Sets the name of the generated library.
      fileName: (format) => `index.${format}.js`, // Generates the output file name based on the format.
      formats: ["cjs", "es"], // Specifies the output formats (CommonJS and ES modules).
    },
    rollupOptions: {
      // `react` alone does not externalize `react/jsx-runtime`; without these,
      // Rollup inlines jsx-runtime from this package's node_modules and the host
      // app loads two JSX runtimes → crashes like "recentlyCreatedOwnerStacks".
      external: [
        ...Object.keys(peerDependencies),
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    sourcemap: true, // Generates source maps for debugging.
    emptyOutDir: true, // Clears the output directory before building.
  },
  optimizeDeps: {
    include: ["react", "react/jsx-runtime"]
  },
  plugins: [dts()], // Uses the 'vite-plugin-dts' plugin for generating TypeScript declaration files (d.ts).
});
