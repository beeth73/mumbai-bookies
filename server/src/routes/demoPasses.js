import ReaderPass from '../models/ReaderPass.js';
import { generateAccessionId } from '../utils/accessionEngine.js';
import { text, optionalText } from '../lib/validate.js';

// The homepage "library card machine": anyone may stamp a demo pass, no account.
// It is rate limited, validated, and has no special names or return of old passes.
export default async function stampDemoPass(req, res) {
  const body = req.body || {};
  const name = text(body.name, 80);
  const book = optionalText(body.book, 120);
  const sanctuary = optionalText(body.sanctuary, 60);
  if (!name) return res.status(400).json({ error: 'Reader name is required (80 characters at most)' });
  if (book === null || sanctuary === null) return res.status(400).json({ error: 'Book or sanctuary is too long' });

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const accessionId = await generateAccessionId('MUM', 'SU');
      const pass = await ReaderPass.create({
        accessionId,
        name,
        currentBook: book || 'Unspecified Volume',
        homeSanctuary: sanctuary || 'Cooperage Bandstand Garden',
      });
      return res.status(201).json(pass);
    } catch (e) {
      if (e.code === 11000 && e.keyPattern?.accessionId) continue;
      throw e;
    }
  }
  return res.status(503).json({ error: 'Could not allocate an accession number, please retry' });
}
