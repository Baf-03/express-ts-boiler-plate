import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer } from "http";
import admin from "firebase-admin";

// Central imports
import {
  Request,
  Response,
  SocketServer,
  prisma,
  appConfig,
  connectRedis,
  errorHandler,
  setupSocket,
  getLandingPageHtml
} from "./imports";

// Firebase config (JSON import)
import serviceAccount from "./config/service_account_key.json";

// Routes
import routes from "./modules/routes";


export const app = express();
const httpServer = createServer(app);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static("public"));

// ============================================
// Socket.IO Setup
// ============================================
const io = new SocketServer(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
  pingInterval: 10000,
  pingTimeout: 5000,
});

// Attach io to requests
app.use((req: Request, _res: Response, next) => {
  req.io = io;
  next();
});


// Landing page
app.get("/", (_req: Request, res: Response) => {
  res.send(getLandingPageHtml());
});

// Health check
app.get("/health", (_req: Request, res: Response) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API routes
app.use("/api", routes);

// Error handler (must be last)
app.use(errorHandler);

// ============================================
// Initialization
// ============================================

async function initializeServices(): Promise<void> {
  // Initialize Firebase
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
    console.log("✅ Firebase initialized");
  }

  // Connect to database
  try {
    await prisma.$connect();
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }

  // Connect to Redis
  try {
    await connectRedis();
  } catch (error) {
    console.error("⚠️ Redis connection failed (non-fatal):", error);
  }

  // Setup socket handlers
  setupSocket(io);
  console.log("✅ Socket.IO initialized");
}

async function findAvailablePort(startPort: number, maxAttempts = 10): Promise<number> {
  const net = await import("net");
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const port = startPort + attempt;
    const isAvailable = await new Promise<boolean>((resolve) => {
      const tester = net.createServer()
        .once("error", () => resolve(false))
        .once("listening", () => {
          tester.close(() => resolve(true));
        })
        .listen(port);
    });
    
    if (isAvailable) {
      return port;
    }
    console.log(`⚠️ Port ${port} in use, trying ${port + 1}...`);
  }
  
  throw new Error(`No available port found after ${maxAttempts} attempts`);
}

async function startServer(initialPort: number): Promise<void> {
  try {
    const port = await findAvailablePort(initialPort);
    
    httpServer.listen(port, () => {
      console.log(`
╔════════════════════════════════════════╗
║     🚀 Server Started Successfully     ║
╠════════════════════════════════════════╣
║  URL: ${`http://localhost:${port}`.padEnd(32)}║
║  Environment: ${(appConfig.nodeEnv || "development").padEnd(24)}║
╚════════════════════════════════════════╝
      `);
    });

    httpServer.on("error", (err) => {
      console.error("Server error:", err);
      process.exit(1);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Graceful shutdown
function setupGracefulShutdown(): void {
  const shutdown = async (signal: string) => {
    console.log(`\n${signal} received. Shutting down gracefully...`);

    httpServer.close(() => {
      console.log("HTTP server closed");
    });

    await prisma.$disconnect();
    console.log("Database disconnected");

    process.exit(0);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

// ============================================
// Start Application
// ============================================
(async () => {
  await initializeServices();
  setupGracefulShutdown();
  await startServer(appConfig.port);
})();

// Export for testing
export { io, httpServer };
