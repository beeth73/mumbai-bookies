import mongoose from 'mongoose';

const readerPassSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Reader name is required'],
    trim: true,
  },
  book: {
    type: String,
    trim: true,
    default: 'Unspecified Volume',
  },
  sanctuary: {
    type: String,
    required: true,
    enum: [
      'Cooperage Bandstand Garden',
      'Asiatic Library Steps',
      'NCPA Nariman Point',
      'David Sassoon Library',
      'Juhu Beach',
    ],
    default: 'Cooperage Bandstand Garden',
  },
  passNumber: {
    type: String,
    unique: true,
  },
  stampsCount: {
    type: Number,
    default: 1,
  },
  status: {
    type: String,
    enum: ['active', 'admitted', 'archived'],
    default: 'active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Clean async hook for modern Mongoose (no next parameter)
readerPassSchema.pre('save', async function () {
  if (!this.passNumber) {
    const count = await this.constructor.countDocuments();
    const formattedNum = String(count + 1).padStart(4, '0');
    this.passNumber = `#MB-2026-${formattedNum}`;
  }
});

export default mongoose.model('ReaderPass', readerPassSchema);