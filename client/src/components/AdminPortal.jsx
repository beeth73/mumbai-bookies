import React, { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:5001').replace(/\/+$/, '');
const box = 'border-2 border-[#2B1A10] bg-[#FFF9EC] shadow-[4px_4px_0_#17120E]';
const inp = 'w-full border-2 border-[#2B1A10] bg-[#FFF9EC] px-3 py-2 font-mono text-sm text-[#2B1A10] outline-none focus:border-[#FF5722]';
const btn = 'keep-orange border-2 border-[#2B1A10] bg-[#FF5722] px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_#17120E] disabled:opacity-60';
const lab = 'mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest text-[#6B4A30]';
const DESKS = [
  ['dispatch', '1 · Dispatch'],
  ['session', '2 · Sunday Session'],
  ['registry', '3 · Member Registry'],
  ['stamps', '4 · Stamp Workshop'],
  ['venues', '5 · Sanctuaries'],
  ['crates', '6 · Books & Crates'],
];
const SOON = {
  session: 'Secret “Word of the Morning” seal, live roster, manual stamp, WhatsApp and CSV export. Needs an attendance model and the stamping flow in LibraryCardMachine.',
  stamps: 'Badge artwork uploads to Supabase Storage, ink and shape options, distribution and milestone rules.',
  venues: 'Active / resting toggles for the six sanctuaries and the logistics editor.',
  crates: 'School crate tracker, Book of the Month, and review moderation.',
};

async function call(path, opts = {}, tokenOverride) {
  let res;
  try {
    let token = tokenOverride;
    if (!token) {
      const { data: { session } } = await supabase.auth.getSession();
      token = session?.access_token || '';
    }
    res = await fetch(API + path, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(opts.headers || {}),
      },
    });
  } catch {
    const networkError = new Error('Server/network unavailable. Check the Render server, your connection, and CORS configuration.');
    networkError.status = 'network';
    throw networkError;
  }

  const raw = await res.text();
  let j;
  try {
    j = JSON.parse(raw);
  } catch {
    const error = new Error(`API replied HTTP ${res.status} (not JSON). Is the server running with the admin routes mounted?`);
    error.status = res.status;
    throw error;
  }
  if (!res.ok) {
    const error = new Error(j.error || `Request failed (HTTP ${res.status})`);
    error.status = res.status;
    throw error;
  }
  console.log('[AdminPortal]', res.status, API + path, raw);
  return j;
}

function Dispatch() {
  const [n, setN] = useState({ tag: 'GAZETTE', message: '', live: false, expiresAt: '' });
  const [msg, setMsg] = useState('');
  useEffect(() => {
    call('/api/admin/notice')
      .then((d) => setN((o) => ({ ...o, ...d, expiresAt: d.expiresAt ? d.expiresAt.slice(0, 16) : '' })))
      .catch((e) => setMsg(e.message));
  }, []);
  const save = async () => {
    try {
      await call('/api/admin/notice', {
        method: 'PUT',
        body: JSON.stringify({ ...n, expiresAt: n.expiresAt ? new Date(n.expiresAt).toISOString() : null }),
      });
      setMsg('Saved. The site banner updates on the next page load.');
    } catch (e) {
      setMsg(e.message);
    }
  };
  return (
    <div className={`${box} max-w-xl space-y-4 p-5`}>
      <div>
        <label className={lab}>Tag</label>
        <select className={inp} value={n.tag} onChange={(e) => setN({ ...n, tag: e.target.value })}>
          {['WEATHER ALERT', 'SPECIAL SESSION', 'LOCATION NOTICE', 'GAZETTE'].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className={lab}>Message ({n.message.length}/240)</label>
        <textarea rows={3} maxLength={240} className={inp} value={n.message} onChange={(e) => setN({ ...n, message: e.target.value })} placeholder="Monsoon showers expected. Move under the Cooperage roof canopy." />
      </div>
      <div>
        <label className={lab}>Hide automatically after</label>
        <input type="datetime-local" className={inp} value={n.expiresAt} onChange={(e) => setN({ ...n, expiresAt: e.target.value })} />
      </div>
      <label className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
        <input type="checkbox" checked={n.live} onChange={(e) => setN({ ...n, live: e.target.checked })} /> Broadcast LIVE on every device
      </label>
      <div className="rounded-sm border border-dashed border-[#8A6342] p-2 font-mono text-xs">
        Preview: {n.live ? `[${n.tag}] ${n.message}` : 'Banner hidden. The default festival line shows.'}
      </div>
      <button className={btn} onClick={save}>Save dispatch</button>
      {msg && <p className="font-mono text-xs text-[#6B4A30]">{msg}</p>}
    </div>
  );
}

function Registry() {
  const [q, setQ] = useState('');
  const [data, setData] = useState({ total: 0, members: [] });
  const [reserved, setReserved] = useState([]);
  const [edit, setEdit] = useState({});
  const [msg, setMsg] = useState('');
  const load = useCallback(() => {
    call(`/api/admin/members?q=${encodeURIComponent(q)}`).then(setData).catch((e) => setMsg(e.message));
    call('/api/admin/reserved?city=MUM').then(setReserved).catch(() => {});
  }, [q]);
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);
  const save = async (m) => {
    try {
      await call(`/api/admin/members/${m._id}/accession`, {
        method: 'PATCH',
        body: JSON.stringify({ accessionId: edit[m._id] }),
      });
      setMsg(`${m.name} is now ${edit[m._id].toUpperCase()}`);
      setEdit((e) => ({ ...e, [m._id]: undefined }));
      load();
    } catch (e) {
      setMsg(e.message);
    }
  };
  return (
    <div className="space-y-6">
      <div className={`${box} p-5`}>
        <label className={lab}>Search name, phone, email or hex (try 5777) · {data.total} members</label>
        <input className={inp} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the registry" />
        {msg && <p className="mt-2 font-mono text-xs text-[#FF5722]">{msg}</p>}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left font-mono text-xs">
            <thead>
              <tr className="border-b-2 border-[#2B1A10] uppercase text-[#6B4A30]">
                <th className="py-2">Reader</th><th>Contact</th><th>Book</th><th>Accession ID</th>
              </tr>
            </thead>
            <tbody>
              {data.members.map((m) => (
                <tr key={m._id} className="border-b border-dashed border-[#8A6342] align-top">
                  <td className="py-2 font-bold">{m.name}{m.isVip && ' ★'}</td>
                  <td>{m.phone}<br />{m.email}</td>
                  <td>{m.currentBook}</td>
                  <td>
                    <div className="flex gap-1">
                      <input
                        className={`${inp} !w-36 !py-1`}
                        value={edit[m._id] ?? m.accessionId}
                        onChange={(e) => setEdit({ ...edit, [m._id]: e.target.value })}
                      />
                      {edit[m._id] && edit[m._id] !== m.accessionId && (
                        <button className={`${btn} !px-2 !py-1`} onClick={() => save(m)}>Save</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={`${box} p-5`}>
        <h3 className="mb-3 font-serif text-xl">Reserved pool · MUM-SU-0001 to 0032</h3>
        <div className="grid grid-cols-2 gap-2 font-mono text-[11px] sm:grid-cols-5">
          {reserved.map((r) => (
            <div key={r.id} className={`border p-1.5 ${r.holder ? 'border-[#2B1A10] bg-[#F3E7CC] font-bold' : 'border-dashed border-[#8A6342] text-[#8A6342]'}`}>
              {r.id.slice(-4)} · {r.holder || 'free'}
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[11px] text-[#6B4A30]">To grant a reserved number, find the member above and type the ID, for example MUM-SU-0007.</p>
      </div>
    </div>
  );
}

export default function AdminPortal() {
  const [desk, setDesk] = useState('dispatch');
  const [state, setState] = useState({ status: 'loading' });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [signInMessage, setSignInMessage] = useState('');

  const checkAdmin = useCallback(async (tokenOverride) => {
    setState({ status: 'loading' });
    try {
      const d = await call('/api/admin/me', {}, tokenOverride);
      setSignInMessage('');
      setState({ status: 'ok', email: d.email });
    } catch (error) {
      setSignInMessage('');
      if (error.status === 401) {
        await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
        setState({ status: 'denied', kind: 'unauthorized', error: error.message || 'Your session is missing or expired.' });
      } else if (error.status === 403) {
        setState({ status: 'denied', kind: 'forbidden', error: error.message || 'Head Librarians only.' });
      } else if (error.status === 'network') {
        setState({ status: 'denied', kind: 'network', error: error.message });
      } else {
        setState({ status: 'denied', kind: 'unknown', error: error.message });
      }
    }
  }, []);

  useEffect(() => { checkAdmin(); }, [checkAdmin]);

  const signIn = async (event) => {
    event.preventDefault();
    setSigningIn(true);
    setSignInMessage('Signing in…');
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) {
        setSignInMessage(error.message);
        return;
      }
      setPassword('');
      await checkAdmin(data?.session?.access_token);
    } finally {
      setSigningIn(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
    setState({ status: 'denied', kind: 'unauthorized', error: 'Signed out. Sign in with a Head Librarian account.' });
  };

  const showSignInForm = state.kind === 'unauthorized' || state.kind === 'forbidden';

  return (
    <div className="min-h-screen bg-[#F6EEDD] p-4 font-sans text-[#2B1A10] sm:p-8">
      <header className="mx-auto mb-6 flex max-w-5xl flex-wrap items-end justify-between gap-3 border-b-4 border-[#2B1A10] pb-4">
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5722]">Mumbai Bookies</div>
          <h1 className="font-serif text-3xl sm:text-4xl">The Head Librarian Desk</h1>
        </div>
        <div className="flex items-center gap-4">
          {state.status === 'ok' && (
            <button type="button" onClick={signOut} className="font-mono text-xs font-bold uppercase text-[#FF5722] underline">
              Sign out ({state.email})
            </button>
          )}
          <a href="/" className="font-mono text-xs font-bold uppercase underline">← Back to the site</a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl">
        {state.status === 'loading' && <p className="font-mono text-sm">Checking your credentials…</p>}

        {state.status === 'denied' && (
          <div className="space-y-4">
            <div className={`${box} flex flex-wrap items-center justify-between gap-3 p-5 font-mono text-sm`}>
              <span>{state.error}</span>
              {state.kind === 'network' && (
                <button type="button" onClick={() => checkAdmin()} className={btn}>Retry</button>
              )}
            </div>

            {showSignInForm && (
              <form onSubmit={signIn} className={`${box} max-w-md space-y-3 p-5`}>
                <h2 className="font-serif text-xl">Head Librarian Sign In</h2>
                <div>
                  <label className={lab} htmlFor="admin-email">Email</label>
                  <input id="admin-email" type="email" required className={inp} value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                  <label className={lab} htmlFor="admin-passcode">Passcode</label>
                  <input id="admin-passcode" type="password" required className={inp} value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" disabled={signingIn} className={btn}>
                  {signingIn ? 'Signing in…' : 'Sign in'}
                </button>
                {signInMessage && <p className="font-mono text-xs text-[#FF5722]">{signInMessage}</p>}
              </form>
            )}
          </div>
        )}

        {state.status === 'ok' && (
          <>
            <nav className="mb-6 flex gap-2 overflow-x-auto">
              {DESKS.map(([k, t]) => (
                <button
                  key={k}
                  onClick={() => setDesk(k)}
                  className={`shrink-0 border-2 border-[#2B1A10] px-3 py-2 font-mono text-[11px] font-bold uppercase ${desk === k ? 'keep-orange bg-[#FF5722] text-white' : 'bg-[#FFF9EC]'}`}
                >
                  {t}
                </button>
              ))}
            </nav>
            {desk === 'dispatch' && <Dispatch />}
            {desk === 'registry' && <Registry />}
            {SOON[desk] && (
              <div className={`${box} max-w-xl p-5`}>
                <div className="mb-1 font-mono text-[10px] font-bold uppercase text-[#FF5722]">Next on the workbench</div>
                <p className="font-serif text-lg">{SOON[desk]}</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}