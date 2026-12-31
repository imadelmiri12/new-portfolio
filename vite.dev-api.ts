// @ts-nocheck (small dev-only Node helper, no @types/node in this project)
import { loadEnv, type Plugin } from "vite";

// Runs api/chat.js during `npm run dev`, the way Vercel runs it in production
export default function devApi(): Plugin {
  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server) {
      const key = loadEnv("development", process.cwd(), "").GROQ_API_KEY;
      if (key) process.env.GROQ_API_KEY = key;
      server.middlewares.use("/api/chat", async (req, res) => {
        let raw = "";
        for await (const chunk of req) raw += chunk;
        const reply = {
          status(code: number) { res.statusCode = code; return reply; },
          json(data: unknown) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(data)); },
        };
        try {
          const { default: handler } = await server.ssrLoadModule("/api/chat.js");
          await handler({ method: req.method, body: JSON.parse(raw || "{}") }, reply);
        } catch (error) {
          console.error(error);
          reply.status(500).json({ error: "chat failed" });
        }
      });
    },
  };
}
