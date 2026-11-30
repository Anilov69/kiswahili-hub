import React, { useState } from 'react';
import { Lock, Mail, ShieldCheck, User, Zap } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const AdminAuthCard: React.FC = () => {
  const { signInAdmin, signUpAdmin, storageMode } = useData();
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === 'signup') {
        await signUpAdmin(email, password, name);
      } else {
        await signInAdmin(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] text-sm text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#065F46]/20 dark:focus:ring-[#10B981]/25 focus:border-[#065F46] dark:focus:border-[#10B981] min-h-[42px]';

  return (
    <div className="max-w-md mx-auto py-4 sm:py-8">
      <div className="rounded-2xl bg-white dark:bg-[#131C31] border border-[#E2E8F0] dark:border-[#1E293B] p-6 sm:p-7 shadow-sm space-y-5">
        <div className="space-y-1.5 text-center">
          <div className="w-11 h-11 rounded-2xl bg-[#065F46] dark:bg-[#10B981] text-white dark:text-[#0B1120] flex items-center justify-center mx-auto shadow-xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Kiswahili Hub Admin
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Instant email &amp; password access — no OTP or email verification required.
          </p>
        </div>

        <div className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-[#065F46] dark:text-[#10B981] font-medium">
          <Zap className="w-3.5 h-3.5 shrink-0" />
          <span>
            {storageMode === 'cloud'
              ? 'Connected to Supabase Cloud Persistence'
              : 'Zero-Config Local Mode Active (Instant Testing)'}
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-white dark:bg-[#131C31] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xs border border-[#E2E8F0] dark:border-[#1E293B]'
                : 'text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'signin'
                ? 'bg-white dark:bg-[#131C31] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xs border border-[#E2E8F0] dark:border-[#1E293B]'
                : 'text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Admin Name (Optional)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mwalimu Andrew"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@kiswahilihub.ug"
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className={inputClass}
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] dark:bg-[#10B981] dark:hover:bg-emerald-400 disabled:opacity-60 text-white dark:text-[#0B1120] font-heading font-bold text-sm transition-colors cursor-pointer min-h-[44px]"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'signup'
              ? 'Register & Enter Dashboard Immediately'
              : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
