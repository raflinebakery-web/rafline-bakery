import path from "node:path"
import { Readable } from "node:stream"
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const API_ROUTES = new Set(["content", "upload", "image", "session"])

// Runs the same handlers as the Vercel Functions in /api during `vite dev`.
function localApi() {
  return {
    name: "local-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, "http://localhost")
        const route = url.pathname.match(/^\/api\/([a-z-]+)\/?$/)?.[1]
        if (!route || !API_ROUTES.has(route)) return next()

        try {
          const mod = await server.ssrLoadModule(`/api/${route}.js`)
          const handler = mod[req.method]
          if (!handler) {
            res.statusCode = 405
            return res.end("Method not allowed")
          }

          const hasBody = !["GET", "HEAD"].includes(req.method)
          const request = new Request(url, {
            method: req.method,
            headers: req.headers,
            body: hasBody ? Readable.toWeb(req) : undefined,
            duplex: hasBody ? "half" : undefined,
          })
          const response = await handler(request)

          res.statusCode = response.status
          response.headers.forEach((value, key) => {
            if (key !== "set-cookie") res.setHeader(key, value)
          })
          const cookies = response.headers.getSetCookie()
          if (cookies.length) res.setHeader("set-cookie", cookies)
          if (response.body) Readable.fromWeb(response.body).pipe(res)
          else res.end()
        } catch (error) {
          console.error("[api]", error)
          res.statusCode = 500
          res.end("Internal error")
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value

  return {
    plugins: [react(), localApi()],
    server: {
      allowedHosts: ["sb-5og6nuszjon3.vercel.run", ".vercel.run"],
    },
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "src") },
    },
  }
});
