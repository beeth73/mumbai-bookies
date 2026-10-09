import { Router } from 'express';
import ReaderPass from '../models/ReaderPass.js';
import { generateAccessionId, isVipName } from '../utils/accessionEngine.js';

const router = Router();

router.post('/unified', async (req, res) => {
  const { name, phone, email, currentBook, supabaseUid, city, day } = req.body || {};
  if (!name?.trim() || !supabaseUid) return res.status(400).json({ error: 'name and supabaseUid are required' });
  try {
    const existing = await ReaderPass.findOne({ supabaseUid });
    if (existing) return res.json(existing);
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const accessionId = await generateAccessionId(name, city, day);
        const pass = await ReaderPass.create({
          accessionId, supabaseUid, name, email, phone,
          currentBook: currentBook?.trim() || undefined,
          isVip: isVipName(name),
        });
        return res.status(201).json(pass);
      } catch (e) {
        if (e.code === 11000 && e.keyPattern?.accessionId && !isVipName(name)) continue;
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
    const email = (req.query.email || '').toLowerCase().trim();
    
    // Look up by Supabase UID or by email
    const query = {
      $or: [
        { supabaseUid: req.params.uid },
        ...(email ? [{ email }] : [])
      ]
    };
    
    let pass = await ReaderPass.findOne(query);

    // If it found your record via email, permanently attach your real Supabase UID!
    if (pass && pass.supabaseUid !== req.params.uid) {
      pass.supabaseUid = req.params.uid;
      await pass.save();
      console.log(`🔗 Linked Accession ID ${pass.accessionId} to real Supabase UID: ${req.params.uid}`);
    }

    return pass ? res.json(pass) : res.status(404).json({ error: 'No pass for this reader' });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

export default router;
