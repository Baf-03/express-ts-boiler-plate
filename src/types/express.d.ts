import { Server as SocketServer } from "socket.io";
import { User } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      io: SocketServer;
      user: User;
    }
  }
}

export {};

