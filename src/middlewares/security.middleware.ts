import rateLimit, { ipKeyGenerator } from "express-rate-limit";

export function createApiLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    keyGenerator: (req) => `${ipKeyGenerator(req.ip || '')}:${req.path}`,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      status: 429,
      error: "Too many requests from this IP, please try again after 15 minutes",
    },
  });
}