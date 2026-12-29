import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url)).replace(/\/$/, "")

export default defineConfig({
  root: "preview",
  plugins: [
    react(),
    tailwindcss(),
    {
      // Vite watches only the preview folder. This shows screens that are added, deleted, or
      // written again, without a restart.
      name: "watch-screens",
      configureServer(server) {
        const folders = [`${root}/screens`, `${root}/layouts`]
        const refresh = (file: string) => {
          if (!folders.some((folder) => file.startsWith(folder))) return
          server.moduleGraph.invalidateAll()
          server.ws.send({ type: "full-reload" })
        }
        server.watcher.add(folders)
        server.watcher.on("add", refresh).on("unlink", refresh)
      },
    },
  ],
  resolve: { alias: { "@": root } },
  build: { outDir: "../dist", emptyOutDir: true },
})
