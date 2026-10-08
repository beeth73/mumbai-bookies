import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import ReaderPass from './models/ReaderPass.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'https://mumbai-bookies.vercel.app'],
  credentials: true,
}));
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'active', service: 'Mumbai Bookies Archive API', timestamp: new Date() });
});

// 1. Issue a New Reader Pass (Replaces Google Forms)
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
    console.log(`📖 Stamped new pass: ${savedPass.passNumber} for ${savedPass.name}`);
    res.status(201).json(savedPass);
  } catch (error) {
    console.error('Error creating pass:', error.message);
    res.status(500).json({ error: 'Failed to stamp reader pass' });
  }
});

// 2. Fetch All Stamped Passes (For the community ledger)
app.get('/api/passes', async (req, res) => {
  try {
    const passes = await ReaderPass.find().sort({ createdAt: -1 }).limit(50);
    res.json(passes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve passes' });
  }
});

app.listen(PORT, () => {
  console.log(`🚂 Server running on http://localhost:${PORT}`);
});