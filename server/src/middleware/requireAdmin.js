import { verifyToken } from './requireUser.js';

// Read on every request so the list can change without a code change.
const adminEmails = () => (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

export default async function requireAdmin(req, res, next) {
  if (req.admin) return next();

  const user = await verifyToken(req);
  if (!user) return res.status(401).json({ error: 'Sign in required' });

  // Both checks matter: without a confirmed email, anyone could register an
  // account with an admin's address and pass the list check below.
  if (!user.emailConfirmed || !adminEmails().includes(user.email)) {
    console.warn('[requireAdmin] refused a signed-in user');
    return res.status(403).json({ error: 'Head Librarians only' });
  }

  req.admin = user;
  next();
}
