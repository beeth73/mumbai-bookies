import { Router } from 'express';
import ReaderPass from '../models/ReaderPass.js';
import Notice from '../models/Notice.js';
import requireAdmin from '../middleware/requireAdmin.js';
import { optionalText } from '../lib/validate.js';

const router = Router();
const ID_RE = /^(MUM|BLR|PUN|DEL|CHE|KOL|HYD)-(SU|SA)-[0-9A-F]{4}$/;
const OBJECT_ID_RE = /^[0-9a-f]{24}$/i;
const NOTICE_TAGS = ['WEATHER ALERT', 'SPECIAL SESSION', 'LOCATION NOTICE', 'GAZETTE'];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/notice', async (_req, res) => {
  const n = await Notice.findOne({ key: 'ticker' });
  const live = !!n && n.live && n.message && (!n.expiresAt || n.expiresAt > new Date());
  res.json(live ? { live: true, tag: n.tag, message: n.message } : { live: false });
});

router.use('/admin', requireAdmin);
router.get('/admin/me', (req, res) => res.json({ email: req.admin.email }));

router.get('/admin/notice', async (_req, res) => res.json((await Notice.findOne({ key: 'ticker' })) || {}));
router.put('/admin/notice', async (req, res) => {
  const { tag, message, live, expiresAt } = req.body || {};
  const msg = optionalText(message, 240);
  if (!NOTICE_TAGS.includes(tag)) return res.status(400).json({ error: 'Unknown notice tag' });
  if (msg === null) return res.status(400).json({ error: 'Message must be 240 characters or fewer' });
  let expires = null;
  if (expiresAt) {
    expires = typeof expiresAt === 'string' ? new Date(expiresAt) : null;
    if (!expires || Number.isNaN(expires.getTime())) return res.status(400).json({ error: 'Invalid expiry date' });
  }
  const n = await Notice.findOneAndUpdate(
    { key: 'ticker' },
    { tag, message: msg, live: live === true, expiresAt: expires, updatedBy: req.admin.email },
    { upsert: true, new: true, runValidators: true },
  );
  res.json(n);
});

router.get('/admin/members', async (req, res) => {
  const q = optionalText(req.query.q, 50);
  if (q === null) return res.status(400).json({ error: 'Search text is too long' });
  const find = q ? { $or: ['name', 'phone', 'email', 'accessionId'].map((k) => ({ [k]: new RegExp(esc(q), 'i') })) } : {};
  res.json({ total: await ReaderPass.countDocuments(), members: await ReaderPass.find(find).sort({ createdAt: -1 }).limit(50) });
});

router.patch('/admin/members/:id/accession', async (req, res) => {
  const { id } = req.params;
  if (!OBJECT_ID_RE.test(id)) return res.status(400).json({ error: 'Invalid member id' });
  const raw = req.body?.accessionId;
  const accessionId = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  if (!ID_RE.test(accessionId)) return res.status(400).json({ error: 'Format must be CITY-DAY-HEX4, e.g. MUM-SU-0A4F' });
  const clash = await ReaderPass.findOne({ accessionId, _id: { $ne: id } });
  if (clash) return res.status(409).json({ error: `${accessionId} already belongs to ${clash.name}` });
  const m = await ReaderPass.findByIdAndUpdate(id, { accessionId }, { new: true });
  m ? res.json(m) : res.status(404).json({ error: 'Member not found' });
});

router.get('/admin/reserved', async (req, res) => {
  const city = typeof req.query.city === 'string' && /^[A-Z]{3}$/.test(req.query.city) ? req.query.city : 'MUM';
  const ids = Array.from({ length: 50 }, (_, i) => `${city}-SU-${(i + 1).toString(16).toUpperCase().padStart(4, '0')}`);
  const held = await ReaderPass.find({ accessionId: { $in: ids } }, 'accessionId name');
  const by = Object.fromEntries(held.map((h) => [h.accessionId, h.name]));
  res.json(ids.map((id) => ({ id, holder: by[id] || null })));
});

export default router;
