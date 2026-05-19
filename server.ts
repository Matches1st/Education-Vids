import express from "express";
import http from "http";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createBareServer } from "@tomphttp/bare-server-node";

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const PORT = 3000;

  const bareServer = createBareServer("/bare/");
  
  // Intercept requests for the Bare Server
  server.on("request", (req, res) => {
    // If not a bare route, express app handles it
    if (bareServer.shouldRoute(req)) {
      bareServer.routeRequest(req, res);
    }
  });

  server.on("upgrade", (req, socket, head) => {
    if (bareServer.shouldRoute(req)) {
      bareServer.routeUpgrade(req, socket, head);
    }
  });

  // Serve Ultraviolet dist directory statically at /uv/
  const uvDistPath = path.join(process.cwd(), "node_modules", "@titaniumnetwork-dev", "ultraviolet", "dist");
  app.use("/uv/", express.static(uvDistPath));
  app.use(express.static("public"));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
