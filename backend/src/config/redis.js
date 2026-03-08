const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL,
  socket: {
    reconnectStrategy: (retries) => {
      if (retries > 10) {
        return new Error("Redis retry attempts exhausted");
      }
      return retries * 500;
    },
  },
});

redisClient.on("connect", () => {
  console.log("Redis Connecting...");
});

redisClient.on("ready", () => {
  console.log("Redis Ready ✅");
});

redisClient.on("end", () => {
  console.log("Redis Connection Closed");
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

/**Connecting to Redis */
async function connectRedis() {
  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
  } catch (error) {
    console.error("Redis connection failed:", error);
    process.exit(1);
  }
}

module.exports = { redisClient, connectRedis };
