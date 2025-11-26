import { Server as SocketServer, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { appConfig } from "../config/app_config";
import { prisma } from "../prisma_client";

// Types
export interface AuthenticatedSocket extends Socket {
  data: { userId: number; email?: string };
}

export type SocketEventHandler = (
  socket: AuthenticatedSocket,
  io: SocketServer,
  ...args: unknown[]
) => Promise<void> | void;

interface SocketResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

type EventRegistrar = (socket: AuthenticatedSocket, io: SocketServer, wrap: WrapFn) => void;
type WrapFn = (handler: SocketEventHandler) => (...args: unknown[]) => Promise<void>;
const moduleRegistrars: EventRegistrar[] = [];

export function registerSocketEvents(registrar: EventRegistrar) {
  moduleRegistrars.push(registrar);
}

function createWrapper(socket: AuthenticatedSocket, io: SocketServer): WrapFn {
  return (handler: SocketEventHandler) => {
    return async (...args: unknown[]) => {
      try {
        await handler(socket, io, ...args);
      } catch (error) {
        console.error("[Socket Error]", error);
        socket.emit("error", {
          success: false,
          message: "Something went wrong",
          error: error instanceof Error ? error.message : "Unknown error",
        } as SocketResponse);
      }
    };
  };
}

export function sendSocketResponse<T>(
  socket: AuthenticatedSocket,
  event: string,
  success: boolean,
  message: string,
  data?: T
) {
  socket.emit(event, { success, message, data } as SocketResponse<T>);
}

function authMiddleware(socket: Socket, next: (err?: Error) => void) {
  try {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(" ")[1];
    if (!token) return next(new Error("Token required"));

    const decoded = jwt.verify(token, appConfig.jwtSecret) as { id: number; email?: string };
    if (!decoded?.id) return next(new Error("Invalid token"));

    socket.data.userId = decoded.id;
    socket.data.email = decoded.email;
    next();
  } catch {
    next(new Error("Invalid token"));
  }
}

const handleConnection: SocketEventHandler = async (socket, io) => {
  const userId = socket.data.userId;
  console.log(`[Socket] User ${userId} connected`);
  
  await prisma.user.update({
    where: { id: userId },
    data: { online: true, socketId: socket.id },
  });

  io.emit(`user-status-${userId}`, { success: true, message: "User online", data: { online: true } });
};

const handleDisconnect: SocketEventHandler = async (socket, io) => {
  const userId = socket.data.userId;
  console.log(`[Socket] User ${userId} disconnected`);

  await prisma.user.update({
    where: { id: userId },
    data: { online: false, socketId: null },
  });

  io.emit(`user-status-${userId}`, { success: true, message: "User offline", data: { online: false } });
};

export function setupSocket(io: SocketServer): void {
  io.use(authMiddleware);

  io.on("connection", async (socket) => {

    const authSocket = socket as AuthenticatedSocket;
    const wrap = createWrapper(authSocket, io);

    try {
      await handleConnection(authSocket, io);

      socket.on("disconnect", wrap(handleDisconnect));

      // Register all module socket handlers
      moduleRegistrars.forEach((registrar) => registrar(authSocket, io, wrap));

    } catch (error) {
      console.error("[Socket] Connection error:", error);
      socket.disconnect(true);
    }
  });
}

export default setupSocket;

// Socket modules are imported via src/modules/index.ts → auth/index.ts
// They self-register using registerSocketEvents() when the modules are loaded
