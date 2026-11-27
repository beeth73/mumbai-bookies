// 1. MUST BE LINE 1 (Loads .env before any other imports execute)
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import ReaderPass from './models/ReaderPass.js';
import { generateAccessionId, isVipName } from './utils/accessionEngine.js';

// Route imports
import adminRoutes from './routes/admin.js';
import unifiedPassRoutes from './routes/unifiedPasses.js';

// 2. INITIALIZE EXPRESS APP (Must be before any app.use)
const app = express();
const PORT = process.env.PORT || 5001;

// 3. CONNECT TO DATABASE
connectDB();

// 4. CORE MIDDLEWARE
app.use(cors({
  origin: ['http://localhost:5173', 'https://mumbai-bookies.vercel.app'],
  credentials: true,
}));
app.use(express.json());

// 5. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({
    status: 'active',
    service: 'Mumbai Bookies Archive & Admin API',
    timestamp: new Date().toISOString()
  });
});

// 6. REGISTER ROUTES
app.use('/api', adminRoutes);
app.use('/api/passes', unifiedPassRoutes);

// Fallback legacy passes route if needed
app.post('/api/passes', async (req, res) => {
  try {
    const { name, book, sanctuary } = req.body || {};
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    if (!trimmedName) {
      return res.status(400).json({ error: 'Reader name is required' });
    }

    const vip = isVipName(trimmedName);
    if (vip) {
      const existingVip = await ReaderPass.findOne({ isVip: true }).sort({ createdAt: 1 });
      if (existingVip) return res.json(existingVip);
    }

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const accessionId = await generateAccessionId(trimmedName, 'MUM', 'SU');
        const newPass = await ReaderPass.create({
          accessionId,
          name: trimmedName,
          currentBook: typeof book === 'string' && book.trim() ? book.trim() : 'Unspecified Volume',
          homeSanctuary: sanctuary || 'Cooperage Bandstand Garden',
          isVip: vip,
        });
        return res.status(201).json(newPass);
      } catch (error) {
        if (error.code === 11000 && error.keyPattern?.accessionId && !vip) continue;
        if (vip && error.code === 11000) {
          const existingVip = await ReaderPass.findOne({ accessionId: 'MUM-SA-5777' });
          if (existingVip) return res.json(existingVip);
        }
        throw error;
      }
    }

    return res.status(503).json({ error: 'Could not allocate an accession number, please retry' });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to stamp reader pass' });
  }
});

// 7. START SERVER
app.listen(PORT, () => {
  console.log(`🚂 Server running on http://localhost:${PORT}`);
});