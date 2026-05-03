import { Server } from "socket.io";
import http from "node:http";
import express from "express";
import path from "node:path";

async function main() {
  const PORT = process.env.PORT || 8000;
  const app = express();
  const server = http.createServer(app);
  const io = new Server();
  io.attach(server);

  io.on("connection", (socket) => {
    socket.on("client:location:update", (data) => {
      io.emit("server:client:location:change", {
        id: socket.id,
        latitude: data.latitude,
        longitude: data.longitude,
      });
    });
  });

  app.use(express.static(path.resolve("./public")));

  app.get("/health", (req, res) => {
    return res.json({ healthy: "ok" });
  });
  server.listen(PORT, () => {
    console.log(`server is listening on http://localhost:${PORT}`);
  });
}

main();
