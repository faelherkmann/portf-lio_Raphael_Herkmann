import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// O modo "singlefile" gera um único index.html com JS, CSS e fontes embutidos.
// Uso apenas para a prévia publicada no Claude; o deploy normal (Vercel) usa o build padrão.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === "singlefile" ? [viteSingleFile()] : [])],
  build: mode === "singlefile" ? { outDir: "dist-preview" } : undefined,
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
}));
