// src/config/connectRedis.ts
import { createClient } from 'redis';

const redisClient = createClient({
  url: 'redis://localhost:6379', // Or use from env
});

export const connectRedis = async (): Promise<void> => {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected successfully");
  } catch (error) {
    console.error("❌ Redis connection failed:", error);
    process.exit(1); // Exit on failure
  }
};

export default redisClient;
