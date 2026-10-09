import mongoose from 'mongoose';

const readerPassSchema = new mongoose.Schema({
  accessionId: { type: String, unique: true, required: true },
  supabaseUid: { type: String, unique: true, sparse: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  currentBook: { type: String, default: 'Unspecified Volume' },
  homeSanctuary: { type: String, default: 'Cooperage Bandstand Garden' },
  stampsCount: { type: Number, default: 1 },
  isVip: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ReaderPass || mongoose.model('ReaderPass', readerPassSchema, 'readerpasses');
