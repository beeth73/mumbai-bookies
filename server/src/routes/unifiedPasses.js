import { Router } from 'express';
import ReaderPass from '../models/ReaderPass.js';
import { generateAccessionId, isVipName } from '../utils/accessionEngine.js';

const router = Router();

router.post('/unified', async (req, res) => {
  const { name, phone, email, currentBook, supabaseUid, city, day } = req.body || {};
  if (!name?.trim() || !supabaseUid) return res.status(400).json({ error: 'name and supabaseUid are required' });

  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  try {
    let existing = await ReaderPass.findOne({ supabaseUid });
    if (!existing && normalizedEmail) {
      existing = await ReaderPass.findOne({ email: normalizedEmail }).sort({ createdAt: 1 });
    }

    if (existing) {
      let changed = false;
      if (existing.supabaseUid !== supabaseUid) {
        existing.supabaseUid = supabaseUid;
        changed = true;
      }
      if (normalizedEmail && existing.email !== normalizedEmail) {
        existing.email = normalizedEmail;
        changed = true;
      }
      if (changed) await existing.save();
      return res.json(existing);
    }

    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const accessionId = await generateAccessionId(name, city, day);
        const pass = await ReaderPass.create({
          accessionId,
          supabaseUid,
          name: name.trim(),
          email: normalizedEmail || undefined,
          phone,
          currentBook: currentBook?.trim() || undefined,
          isVip: isVipName(name),
        });
        return res.status(201).json(pass);
      } catch (e) {
        if (e.code === 11000 && e.keyPattern?.accessionId && !isVipName(name)) continue;
        if (isVipName(name) && e.code === 11000) {
          const vip = await ReaderPass.findOne({ accessionId: 'MUM-SA-5777' });
          if (vip) {
            if (vip.supabaseUid !== supabaseUid || (normalizedEmail && vip.email !== normalizedEmail)) {
              vip.supabaseUid = supabaseUid;
              if (normalizedEmail) vip.email = normalizedEmail;
              await vip.save();
            }
            return res.json(vip);
          }
        }
        if (e.code === 11000) return res.status(409).json({ error: 'A pass already exists for this reader' });
        throw e;
      }
    }
    return res.status(503).json({ error: 'Could not allocate an accession number, please retry' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

router.get('/me/:uid', async (req, res) => {
  try {
    let pass = await ReaderPass.findOne({ supabaseUid: req.params.uid });

    if (!pass) {
      const email = typeof req.query.email === 'string' ? req.query.email.trim().toLowerCase() : '';
      if (email) {
        pass = await ReaderPass.findOne({ email }).sort({ createdAt: 1 });
        if (pass) {
          pass.supabaseUid = req.params.uid;
          await pass.save();
          console.log(`🔗 Linked Accession ID ${pass.accessionId} to real Supabase UID: ${req.params.uid}`);
        }
      }
    }

    return pass ? res.json(pass) : res.status(404).json({ error: 'No pass for this reader' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

export default router;
