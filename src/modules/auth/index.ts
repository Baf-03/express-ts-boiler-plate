// Auth Module Exports
export { default as authRoutes } from "./auth.routes";
export { default as AuthController } from "./controller/auth.controller";
export { default as AuthServices } from "./services/auth.services";
export { default as AuthRepos } from "./repos/auth.repos";
export { default as AuthTransactions } from "./transactions/auth.transactions";
export * from "./auth.types";

// Socket handlers are self-registering, just need to be imported
// They register via registerSocketEvents() when this module loads
import "./sockets/auth.sockets";
