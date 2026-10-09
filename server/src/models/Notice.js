import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  key: { type: String, default: 'ticker', unique: true },
  tag: { type: String, enum: ['WEATHER ALERT', 'SPECIAL SESSION', 'LOCATION NOTICE', 'GAZETTE'], default: 'GAZETTE' },
  message: { type: String, default: '', trim: true, maxlength: 240 },
  live: { type: Boolean, default: false },
  expiresAt: { type: Date, default: null },
  updatedBy: String,
}, { timestamps: true });

export default mongoose.models.Notice || mongoose.model('Notice', noticeSchema);
