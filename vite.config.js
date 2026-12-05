import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === "ha-selector" || tag === "ha-icon",
        },
      },
    }),
  ],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "custom_components/casper_presence/frontend",
    emptyOutDir: false,
    lib: {
      entry: "frontend/panel.ts",
      formats: ["es"],
      fileName: () => "casper-panel.js",
    },
  },
});
