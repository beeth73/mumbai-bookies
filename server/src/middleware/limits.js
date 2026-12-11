import { rateLimit } from 'express-rate-limit';

const limiter = (windowMs, limit, error) => rateLimit({
  windowMs,
  limit,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error },
});

// Created per app instance so each one counts separately.
export const createLimiters = () => ({
  api: limiter(15 * 60 * 1000, 300, 'Too many requests, please slow down'),
  passes: limiter(60 * 60 * 1000, 20, 'Too many pass requests, please try again later'),
  demo: limiter(60 * 60 * 1000, 10, 'Too many passes stamped from here, please try again later'),
});
