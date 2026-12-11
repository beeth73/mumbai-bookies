import { sb } from '../lib/supabase.js';

/**
 * Verifies the Supabase access token in `Authorization: Bearer <token>` and
 * returns the user, or null. Identity always comes from the verified token,
 * never from the request body.
 */
export async function verifyToken(req) {
  const match = /^Bearer\s+(\S+)$/i.exec(req.headers.authorization || '');
  if (!match) return null;
  const { data, error } = await sb.auth.getUser(match[1]);
  if (error || !data?.user) return null;
  const u = data.user;
  return {
    id: u.id,
    email: (u.email || '').toLowerCase(),
    emailConfirmed: Boolean(u.email_confirmed_at || u.confirmed_at),
  };
}

export default async function requireUser(req, res, next) {
  const user = await verifyToken(req);
  if (!user) return res.status(401).json({ error: 'Sign in required' });
  if (!user.emailConfirmed) return res.status(403).json({ error: 'Please confirm your email address first' });
  req.user = user;
  next();
}
