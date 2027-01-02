import http from "node:http";
import app from "./app.js";
import { env } from "./config/environment.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { initializeSocket } from "./sockets/socket.js";

const httpServer = http.createServer(app);
initializeSocket(httpServer);

async function startServer() {
  try {
    await connectDatabase();
  } catch (error) {
    console.error(
      "Failed to connect to MongoDB. Check MONGODB_URI, Atlas Network Access, and DNS connectivity.",
      error.message
    );
    process.exit(1);
  }

  httpServer.listen(env.PORT, () => {
    console.log(
      `Turf Rivalry API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });
}

async function shutdown(signal) {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  httpServer.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
