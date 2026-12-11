import { Router } from 'express';
import ReaderPass from '../models/ReaderPass.js';
import requireUser from '../middleware/requireUser.js';
import { generateAccessionId, isVipEmail, VIP_ACCESSION_ID } from '../utils/accessionEngine.js';
import { text, optionalText, PHONE_RE } from '../lib/validate.js';

const router = Router();

/**
 * The signed-in reader's pass. A pass issued earlier under the same verified
 * email (e.g. before the account was re-created) is linked to this account.
 * Identity comes from the verified token, never from the request.
 */
async function findOrLink(user) {
  let pass = await ReaderPass.findOne({ supabaseUid: user.id });
  if (!pass && user.email) {
    pass = await ReaderPass.findOne({ email: user.email }).sort({ createdAt: 1 });
    if (pass) {
      pass.supabaseUid = user.id;
      await pass.save();
    }
  }
  return pass;
}

router.post('/unified', requireUser, async (req, res) => {
  const body = req.body || {};
  const name = text(body.name, 80);
  const phone = optionalText(body.phone, 20);
  const currentBook = optionalText(body.currentBook, 120);
  const city = typeof body.city === 'string' ? body.city : 'MUM';
  const day = typeof body.day === 'string' ? body.day : 'SU';

  if (!name) return res.status(400).json({ error: 'A name of up to 80 characters is required' });
  if (phone === null || (phone && !PHONE_RE.test(phone))) return res.status(400).json({ error: 'Phone number looks invalid' });
  if (currentBook === null) return res.status(400).json({ error: 'Current book is too long' });

  const existing = await findOrLink(req.user);
  if (existing) return res.json(existing);

  const vip = isVipEmail(req.user.email);
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const accessionId = await generateAccessionId(city, day, { vip });
      const pass = await ReaderPass.create({
        accessionId,
        supabaseUid: req.user.id,
        name,
        email: req.user.email || undefined,
        phone: phone || undefined,
        currentBook: currentBook || undefined,
        isVip: vip,
      });
      return res.status(201).json(pass);
    } catch (e) {
      if (e.code !== 11000) throw e;
      if (vip) {
        // The VIP pass already exists; this verified VIP email may take it over.
        const held = await ReaderPass.findOne({ accessionId: VIP_ACCESSION_ID });
        if (held) {
          held.supabaseUid = req.user.id;
          held.email = req.user.email;
          await held.save();
          return res.json(held);
        }
      }
      if (e.keyPattern?.accessionId && !vip) continue;
      return res.status(409).json({ error: 'A pass already exists for this reader' });
    }
  }
  return res.status(503).json({ error: 'Could not allocate an accession number, please retry' });
});

router.get('/me', requireUser, async (req, res) => {
  const pass = await findOrLink(req.user);
  return pass ? res.json(pass) : res.status(404).json({ error: 'No pass for this reader' });
});

export default router;
