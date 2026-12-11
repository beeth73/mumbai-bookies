// 1. MUST BE FIRST (loads .env before any other module reads process.env)
import 'dotenv/config';

import { connectDB } from './config/db.js';
import { createApp } from './app.js';

const PORT = process.env.PORT || 5001;

connectDB();

createApp().listen(PORT, () => {
  console.log(`🚂 Server running on http://localhost:${PORT}`);
});
