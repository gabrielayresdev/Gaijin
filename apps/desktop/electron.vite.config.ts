import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "electron-vite";

const root = import.meta.dirname;

export default defineConfig({
  // Processo principal (Node) -> out/main/index.js
  main: {
    build: {
      // Pacotes do workspace exportam código-fonte TypeScript, que o Electron
      // não executa: precisam entrar no bundle. Dependências nativas
      // (better-sqlite3) continuam externas.
      externalizeDeps: { exclude: ["@gaijin/database"] },
      rolldownOptions: {
        input: { index: resolve(root, "src/electron/main.ts") },
      },
    },
  },
  // Preload -> out/preload/index.cjs
  // Forçado para CommonJS porque preloads em ESM não funcionam com sandbox
  // (que é o padrão do Electron).
  preload: {
    build: {
      rolldownOptions: {
        input: { index: resolve(root, "src/electron/preload.ts") },
        output: { format: "cjs", entryFileNames: "[name].cjs" },
      },
    },
  },
  // Renderer (React) -> out/renderer/
  renderer: {
    root,
    build: {
      rolldownOptions: {
        input: { index: resolve(root, "index.html") },
      },
    },
    plugins: [react()],
  },
});
