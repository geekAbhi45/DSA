class TokenBucket {
  constructor(capacity, refillRate) {
    this.capacity = capacity;
    this.refillRate = refillRate; // tokens per second
    this.tokens = capacity;        // bucket starts full
    this.lastRefill = Date.now();
  }

  refill() {
    const now = Date.now();

    const elapsed = (now - this.lastRefill) / 1000;

    const newTokens = elapsed * this.refillRate;

    this.tokens = Math.min(
      this.capacity,
      this.tokens + newTokens
    );

    this.lastRefill = now;
  }

  consume(tokens = 1) {
    this.refill();

    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true; // request allowed
    }

    return false; // request rejected
  }
}

const bucket = new TokenBucket(3, 1);

console.log(bucket.consume()); // true
console.log(bucket.consume()); // true
console.log(bucket.consume()); // true
console.log(bucket.consume()); // false

setTimeout(() => {
  console.log(bucket.consume()); // true
}, 1000);







const buckets = new Map();

function rateLimiter(req, res, next) {
  const userId = req.user?.id || req.ip;

  if (!buckets.has(userId)) {
    buckets.set(userId, new TokenBucket(10, 5));
  }

  const bucket = buckets.get(userId);

  if (bucket.consume()) {
    return next();
  }

  return res.status(429).json({
    message: "Too many requests. Please try again later."
  });
}
app.get("/api/products", rateLimiter, (req, res) => {
  res.json({ message: "Products fetched successfully" });
});




//using redis
const { createClient } = require("redis");

const redis = createClient({
  url: "redis://localhost:6379"
});

redis.on("error", (err) => {
  console.error("Redis Error:", err);
});

async function connectRedis() {
  await redis.connect();
  console.log("Redis connected");
}

module.exports = { redis, connectRedis };


const { redis } = require("./redis");

async function rateLimiter(userId) {
  const key = `rate_limit:${userId}`;

  const capacity = 5;
  const refillRate = 1; // 1 token per second

  const now = Date.now();

  // Get existing bucket data
  const data = await redis.hGetAll(key);

  let tokens = Number(data.tokens ?? capacity);
  let lastRefill = Number(data.lastRefill ?? now);

  // Calculate refill tokens
  const elapsed = (now - lastRefill) / 1000;

  tokens = Math.min(capacity, tokens + elapsed * refillRate);

  lastRefill = now;

  // Check token availability
  if (tokens >= 1) {
    tokens -= 1;

    await redis.hSet(key, {
      tokens: tokens.toString(),
      lastRefill: lastRefill.toString()
    });

    await redis.expire(key, 60);

    return true;
  }

  // Save updated bucket state
  await redis.hSet(key, {
    tokens: tokens.toString(),
    lastRefill: lastRefill.toString()
  });

  await redis.expire(key, 60);

  return false;
}

module.exports = rateLimiter;