import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function AdminLoginPage() {
  const { adminToken, setAdminSession } = useStore();
  const navigate = useNavigate();

  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [managedByEnv, setManagedByEnv] = useState(false);
  const [emailHint, setEmailHint] = useState<string>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, []);

  useEffect(() => {
    if (adminToken) {
      navigate('/admin', { replace: true });
      return;
    }
    fetch('/api/admin/auth/status')
      .then((r) => r.json())
      .then((data) => {
        const setupRequired = Boolean(data.needsSetup);
        setNeedsSetup(setupRequired);
        setManagedByEnv(Boolean(data.managedByEnv));
        if (setupRequired && data.adminEmailHint) {
          setEmail(data.adminEmailHint);
        } else if (data.adminEmailHint) {
          setEmailHint(String(data.adminEmailHint));
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [adminToken, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const endpoint = needsSetup
        ? '/api/admin/auth/setup'
        : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(
          'Backend server (/api) is not connected on this domain. Admin login only works when the Node/Express server (server.ts) or database backend is running.'
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid email or password');
        return;
      }
      setAdminSession(data.token, data.email);
      navigate('/admin', { replace: true });
    } catch {
      setError('Could not reach the server. Please check that the backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1B2D] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[16px] border border-[#E5E1D8] p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="font-serif text-xl font-semibold tracking-wide text-[#0F1B2D]">
            NAYAB COLLECTION
          </div>
          <div className="h-[2px] w-12 bg-[#B8924A] mx-auto" />
          <h1 className="font-serif text-2xl font-semibold text-[#0F1B2D] pt-2">
            {needsSetup ? 'Set Up Admin Password' : 'Admin Sign In'}
          </h1>
          <p className="text-xs text-[#6B7280]">
            {needsSetup
              ? 'First-run setup: create your owner credentials to secure the store admin panel.'
              : 'Restricted to store owner'}
          </p>
        </div>

        {checking ? (
          <div className="py-10 text-center text-sm text-[#6B7280]">
            Checking store security status...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailHint ? `e.g. ${emailHint}` : 'Enter admin email'}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
              />
              {!needsSetup && emailHint && (
                <p className="mt-1.5 text-[11px] text-[#6B7280]">
                  Active admin email: <span className="font-mono text-[#0F1B2D]">{emailHint}</span>
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                {needsSetup ? 'Create Password (min 6 chars)' : 'Password'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  minLength={needsSetup ? 6 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 ps-4 pe-11 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute top-1/2 -translate-y-1/2 end-3 p-1 text-[#6B7280] hover:text-[#0F1B2D]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg border border-[#B3261E]/30 bg-[#B3261E]/5 text-xs font-medium text-[#B3261E]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1B2D] text-white font-semibold text-sm hover:bg-[#192b47] disabled:opacity-60"
            >
              <Lock className="w-4 h-4 text-[#B8924A]" strokeWidth={1.5} />
              <span>
                {submitting
                  ? 'Signing in...'
                  : needsSetup
                  ? 'Claim Admin & Sign In'
                  : 'Sign In'}
              </span>
            </button>

            {!needsSetup && managedByEnv && (
              <p className="text-[11px] leading-relaxed text-[#6B7280] bg-[#F7F5F0] border border-[#E5E1D8] rounded-lg p-3">
                Admin email and password are managed in <strong>Secrets</strong> (
                <span className="font-mono">ADMIN_EMAIL</span> &amp;{' '}
                <span className="font-mono">ADMIN_PASSWORD</span>). To change or reset them,
                update those values in Secrets and restart the server.
              </p>
            )}
          </form>
        )}

        <div className="text-center pt-2 border-t border-[#E5E1D8]">
          <Link to="/" className="text-xs text-[#6B7280] hover:text-[#0F1B2D]">
            ← Back to Public Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
