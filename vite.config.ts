import fs from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Certificado autofirmado solo para desarrollo local (no se sube al repo).
// Si los archivos no existen, el servidor de desarrollo usa HTTP.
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
