import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5001';
const field = 'w-full border-2 border-[#2B1A10] bg-[#FFF9EC] px-3 py-2 font-mono text-sm text-[#2B1A10] outline-none focus:border-[#FF5722]';
const label = 'mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest text-[#6B4A30]';

/** Register (Supabase Auth + MongoDB pass) or sign in, in one Ligne claire modal. */
const T = {
  register: ['Come once, and the door stays open', 'One form issues your login and your accession number.'],
  signin: ['Welcome back, reader', 'Sign in to open your passport.'],
  forgot: ['Forgot your passcode?', 'Enter your email and we will send a reset link.'],
  reset: ['Set a new passcode', 'Choose a new passcode (min. 6 characters).'],
};

export default function UnifiedOnboardingModal({ isOpen, onClose, onPassIssued, startMode }) {
  const [mode, setMode] = useState('register');
  const [f, setF] = useState({ name: '', phone: '', email: '', password: '', currentBook: '' });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  useEffect(() => { if (isOpen) { setMode(startMode || 'register'); setMsg(null); } }, [isOpen, startMode]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [isOpen, onClose]);
  if (!isOpen) return null;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const reg = mode === 'register';
  const authTabs = mode === 'register' || mode === 'signin';
  const [title, sub] = T[mode];

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(f.email, { redirectTo: window.location.origin });
        if (error) throw error;
        setMsg({ ok: true, t: 'Reset link sent. Check your inbox (and spam folder).' });
        return;
      }
      if (mode === 'reset') {
        const { error } = await supabase.auth.updateUser({ password: f.password });
        if (error) throw error;
        setMsg({ ok: true, t: 'Passcode updated. You are signed in.' });
        setTimeout(onClose, 1200);
        return;
      }
      if (!reg) {
        const { error } = await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
        if (error) throw error;
        onClose();
        return;
      }
      const { data, error } = await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { name: f.name, phone: f.phone, currentBook: f.currentBook } } });
      if (error) throw error;
      if (!data.user?.id) throw new Error('Sign-up did not return a user id.');
      if (!data.session) {
        // Email confirmation is on: the pass is issued on the first sign-in,
        // once the API can verify who the reader is.
        setMsg({ ok: true, t: 'Almost there. Confirm your email, then sign in and your pass will be issued.' });
        setMode('signin');
        return;
      }
      const res = await fetch(`${API}/api/passes/unified`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
        body: JSON.stringify({ name: f.name, phone: f.phone, currentBook: f.currentBook, city: 'MUM', day: 'SU' }),
      });
      const raw = await res.text();
      let pass;
      try { pass = JSON.parse(raw); } catch { throw new Error(`Your login was created, but the pass server replied HTTP ${res.status} instead of JSON.`); }
      if (!res.ok) throw new Error(pass.error || 'Could not issue your pass');
      onPassIssued?.(pass);
      onClose();
    } catch (err) {
      setMsg({ ok: false, t: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Reader registration" className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/60 p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="relative my-8 w-full max-w-md border-4 border-[#2B1A10] bg-[#F6EEDD] p-6 shadow-[8px_8px_0_#17120E] sm:p-8">
        <button type="button" aria-label="Close" onClick={onClose} className="absolute right-3 top-2 font-mono text-2xl text-[#2B1A10] hover:text-[#FF5722]">×</button>
        <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5722]">Official reader registry</div>
        <h2 className="mb-1 font-serif text-3xl text-[#2B1A10]">{title}</h2>
        <p className="mb-5 font-serif text-sm text-[#6B4A30]">{sub}</p>
        <div className={`mb-5 flex border-2 border-[#2B1A10] font-mono text-[11px] font-bold uppercase ${authTabs ? '' : 'hidden'}`}>
          {[['register', 'Register'], ['signin', 'Sign in']].map(([m, t]) => (
            <button key={m} type="button" onClick={() => { setMode(m); setMsg(null); }} className={`flex-1 py-2 ${mode === m ? 'keep-orange bg-[#FF5722] text-white' : 'bg-[#FFF9EC] text-[#2B1A10]'}`}>{t}</button>
          ))}
        </div>
        <div className="space-y-4">
          {reg && <div><label className={label}>Full name</label><input required className={field} value={f.name} onChange={set('name')} autoComplete="name" /></div>}
          {reg && <div><label className={label}>WhatsApp / mobile number</label><input required type="tel" className={field} value={f.phone} onChange={set('phone')} autoComplete="tel" /></div>}
          {mode !== 'reset' && <div><label className={label}>Email address</label><input required type="email" className={field} value={f.email} onChange={set('email')} autoComplete="email" /></div>}
          {mode !== 'forgot' && <div><label className={label}>{mode === 'reset' ? 'New passcode' : 'Passcode (min. 6 characters)'}</label><input required minLength={6} type="password" className={field} value={f.password} onChange={set('password')} autoComplete={reg || mode === 'reset' ? 'new-password' : 'current-password'} />
            {mode === 'signin' && <button type="button" onClick={() => { setMode('forgot'); setMsg(null); }} className="mt-1 font-mono text-[11px] uppercase text-[#FF5722] underline">Forgot passcode?</button>}</div>}
          {mode === 'forgot' && <button type="button" onClick={() => { setMode('signin'); setMsg(null); }} className="font-mono text-[11px] uppercase text-[#6B4A30] underline">← Back to sign in</button>}
          {reg && <div><label className={label}>Current book (optional)</label><input className={field} placeholder="What are you reading right now?" value={f.currentBook} onChange={set('currentBook')} /></div>}
        </div>
        {msg && <p role="status" className={`mt-4 border-2 border-[#2B1A10] p-2 font-mono text-xs ${msg.ok ? 'bg-[#FFF9EC]' : 'bg-[#FFF9EC] text-[#FF5722]'}`}>{msg.t}</p>}
        <button disabled={busy} className="keep-orange mt-6 w-full border-2 border-[#2B1A10] bg-[#FF5722] py-3 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-[4px_4px_0_#17120E] disabled:opacity-60">
          {busy ? 'Working…' : { register: 'Issue my pass', signin: 'Sign in', forgot: 'Send reset link', reset: 'Save new passcode' }[mode]}
        </button>
        <p className="mt-3 text-center font-mono text-[10px] uppercase text-[#8A6342]">Home sanctuary: Cooperage Bandstand Garden</p>
      </form>
    </div>
  );
}