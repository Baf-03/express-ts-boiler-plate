// ============================================
// CENTRAL IMPORTS HUB
// Import everything from this file across the app
// ============================================

// ==================== EXTERNAL PACKAGES ====================
// Express types
export { Request, Response, NextFunction, Router } from "express";

// Socket.IO types
export { Socket, Server as SocketServer } from "socket.io";

// Prisma
export { prisma } from "./prisma_client";

// External libraries
export * as dotenv from "dotenv";
export * as bcrypt from "bcrypt";
export * as jwt from "jsonwebtoken";

// ==================== CONFIG ====================
export * from "./config";

// ==================== MIDDLEWARES ====================
export * from "./middlewares";

// ==================== UTILS & HELPERS ====================
export * from "./utils";

// ==================== TYPES ====================
export * from "./types";

// ==================== SOCKETS ====================
export * from "./sockets";

// ==================== SHARED ====================
export * from "./shared";

// ==================== MODULES ====================
export * from "./modules";
