// 1. MUST BE LINE 1 (Loads .env before any other imports execute)
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import ReaderPass from './models/ReaderPass.js';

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
    const { name, book, sanctuary } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Reader name is required' });
    }
    const newPass = new ReaderPass({
      name: name.trim(),
      book: book ? book.trim() : 'Unspecified Volume',
      sanctuary: sanctuary || 'Cooperage Bandstand Garden',
    });
    const savedPass = await newPass.save();
    res.status(201).json(savedPass);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to stamp reader pass' });
  }
});

// 7. START SERVER
app.listen(PORT, () => {
  console.log(`🚂 Server running on http://localhost:${PORT}`);
});