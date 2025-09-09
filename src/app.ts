import { appConfig, errorHandler, Server } from "./imports";
import routes from "./modules/routes";
import { createServer } from "http";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import "dotenv/config";
import { prisma } from "./prisma_client";
import setupSocket from "./sockets/socket.server";
import admin from "firebase-admin";
import serviceAccount from "./config/service_account_key.json";
import { Server as SocketServer } from "socket.io";
import redisClient, { connectRedis } from "./config/redis";
import { HelloWorld } from "./modules/hello";

export const app = express();
const httpServer = createServer(app);

declare module "express-serve-static-core" {
  interface Request {
    io: SocketServer;
  }
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

const io = new SocketServer(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
  pingInterval: 10000,
  pingTimeout: 5000,
});

prisma
  .$connect()
  .then(() => console.log("Successfully connected to the database"))
  .catch((error: any) => console.error("Error connecting to the database:", error));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });
}
app.use(express.static('public'));

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.send(HelloWorld());
});

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.send("Hello World!");
});

app.use("/", (req: Request, res: Response, next: NextFunction) => {
  req.io = io;
  next();
});

app.use("/api", routes);
setupSocket(io);

app.use(errorHandler);
connectRedis();

// Function to start server with port increment logic
function startServer(port: number) {
  httpServer.listen(port, () => {
    console.log(
      `Server is running on: ${appConfig.appUrl || `http://localhost:${port}`}`
    );
    console.log(
      "=================================right now there is no api to get user notification!====================================="
    );
  });

  httpServer.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.log(`:warning: Port ${port} is already in use. Trying ${port + 1}...`);
      startServer(port + 1); // Try next port
    } else {
      console.error("Server error:", err);
    }
  });
}

// Start server with initial port
startServer(appConfig.port);

export const getIo = () => io;