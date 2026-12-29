import fs from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Certificado autofirmado para desarrollo, no va en el repo. Si no está, Vite levanta en HTTP.
const keyPath = path.resolve(__dirname, "mymapacheasistent-privateKey.key")
const certPath = path.resolve(__dirname, "mymapacheasistent.crt")
const hasLocalCert = fs.existsSync(keyPath) && fs.existsSync(certPath)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: hasLocalCert
    ? {
        https: {
          key: fs.readFileSync(keyPath),
          cert: fs.readFileSync(certPath),
        },
      }
    : {},
})
