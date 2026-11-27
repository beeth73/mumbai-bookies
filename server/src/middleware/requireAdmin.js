import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = (process.env.SUPABASE_URL || '').trim();
const SUPABASE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const admins = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

// Startup check (visible in Render -> Logs)
console.log('[requireAdmin:init]', {
  urlSet: Boolean(SUPABASE_URL),
  keyPrefix: SUPABASE_KEY ? SUPABASE_KEY.slice(0, 10) + '…' : 'MISSING',
  keyLength: SUPABASE_KEY.length,
  adminCount: admins.length,
});

export default async function requireAdmin(req, res, next) {
  if (req.admin) return next();

  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();

  console.log('[requireAdmin:req]', {
    path: req.originalUrl,
    hasAuthHeader: Boolean(authHeader),
    tokenLength: token.length,
  });

  if (!token) {
    return res.status(401).json({ error: 'Sign in required (no Bearer token received)' });
  }

  const { data, error } = await sb.auth.getUser(token);

  if (error || !data?.user) {
    const debug = {
      supabaseError: error?.message || 'No user returned',
      supabaseStatus: error?.status || null,
      keyPrefix: SUPABASE_KEY ? SUPABASE_KEY.slice(0, 10) + '…' : 'MISSING',
      urlHost: SUPABASE_URL ? new URL(SUPABASE_URL).host : 'MISSING',
    };
    console.error('[requireAdmin:getUser FAILED]', debug);
    return res.status(401).json({
      error: `Auth check failed: ${debug.supabaseError}`,
      debug,
    });
  }

  const userEmail = (data.user.email || '').toLowerCase();
  console.log('[requireAdmin:userVerified]', {
    email: userEmail,
    isAllowed: admins.includes(userEmail),
  });

  if (!admins.includes(userEmail)) {
    return res.status(403).json({
      error: `Head Librarians only (${userEmail} is not in ADMIN_EMAILS)`,
    });
  }

  req.admin = data.user;
  next();
}