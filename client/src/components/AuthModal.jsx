import React, { useState } from 'react';
import { Bookmark, X, Mail, KeyRound, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isSignUp) {
        // Sign Up
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        setMessage('Check your email inbox for the confirmation link to activate your card!');
      } else {
        // Sign In
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        if (onAuthSuccess) onAuthSuccess(data.user);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md border-4 border-[#17120E] bg-[#FAF7F0] p-8 shadow-[8px_8px_0_#080605]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="border-b-2 border-[#17120E] pb-4 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-6 h-7 bg-[#FF5722] border border-[#17120E] flex items-center justify-center rounded-[1px]">
              <Bookmark className="w-3.5 h-3.5 fill-white text-white" />
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-[#FF5722]">
              OFFICIAL READER DOSSIER
            </span>
          </div>
          <h3 className="font-serif text-3xl font-bold text-[#17120E]">
            {isSignUp ? 'Create Reader Registry' : 'Sign in to Sanctuary'}
          </h3>
          <p className="font-serif text-sm text-stone-600 mt-1">
            Access your stamped library card, reading streaks, and saved volumes.
          </p>
        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="p-3 mb-4 bg-red-50 border-2 border-red-900 text-red-900 text-xs font-mono">
            {error}
          </div>
        )}

        {message && (
          <div className="p-3 mb-4 bg-emerald-50 border-2 border-emerald-900 text-emerald-900 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-700 mb-1">
              Reader Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-stone-500" />
              <input 
                type="email" 
                required
                placeholder="reader@mumbaibookies.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border-2 border-[#17120E] pl-9 pr-3.5 py-2 font-mono text-xs text-stone-900 focus:outline-none focus:border-[#FF5722]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-700 mb-1">
              Passcode
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3 top-3 text-stone-500" />
              <input 
                type="password" 
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border-2 border-[#17120E] pl-9 pr-3.5 py-2 font-mono text-xs text-stone-900 focus:outline-none focus:border-[#FF5722]"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full border-2 border-[#17120E] bg-[#17120E] text-[#F1E2B8] py-3 font-mono text-xs uppercase tracking-widest hover:bg-[#FF5722] hover:border-[#FF5722] transition-colors cursor-pointer flex items-center justify-center gap-2 font-bold shadow-[3px_3px_0_#FF5722] disabled:opacity-70 mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verifying Registry...
              </>
            ) : (
              isSignUp ? 'Create Official Account' : 'Authenticate Reader'
            )}
          </button>
        </form>

        {/* Toggle Sign In / Sign Up */}
        <div className="mt-6 pt-4 border-t border-stone-300 text-center text-xs font-mono text-stone-600">
          {isSignUp ? (
            <>
              Already registered in the rolls?{' '}
              <button 
                onClick={() => setIsSignUp(false)} 
                className="text-[#FF5722] font-bold underline cursor-pointer"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              New to the Sunday movement?{' '}
              <button 
                onClick={() => setIsSignUp(true)} 
                className="text-[#FF5722] font-bold underline cursor-pointer"
              >
                Register Here
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}