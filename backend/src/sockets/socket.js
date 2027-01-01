import { Server } from "socket.io";
import { env } from "../config/environment.js";
import { socketMiddleware } from "./socket.middleware.js";
import { registerMatchSocketHandlers } from "./match.socket.js";

let ioInstance = null;

export function initializeSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    },
  });

  ioInstance.use(socketMiddleware);

  ioInstance.on("connection", (socket) => {
    registerMatchSocketHandlers(ioInstance, socket);
  });

  return ioInstance;
}

export function getIO() {
  if (!ioInstance) {
    throw new Error("Socket.IO has not been initialized");
  }
  return ioInstance;
}
