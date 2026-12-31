import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Lock, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/SiteDataContext';

export function AdminLoginPage() {
  const { signIn, isSupabaseConfigured, isAuthenticated } = useAuth();
  const { settings } = useSiteData();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    navigate(redirectTo, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await signIn(email, password);
      toast.success('Welcome back to the studio.');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F5F5F2] px-6 py-8 text-[#1A1A1A]">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863] hover:text-[#1A1A1A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Site
        </Link>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
          <Lock className="h-3 w-3 text-[#F5A623]" />
          Admin Access
        </span>
      </div>

      <div className="mx-auto my-12 w-full max-w-md border border-[#E6E6E1] bg-[#FFFFFF] p-8 md:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
          {settings.agency_name}
        </p>
        <h1 className="mt-2 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A]">Studio Console</h1>
        <p className="mt-2 text-[14px] text-[#646863]">
          Sign in with your Supabase Auth admin account to manage leads, projects,
          services, pricing, and live settings.
        </p>

        {!isSupabaseConfigured && (
          <div className="mt-6 flex items-start gap-3 border border-[#F5A623]/40 bg-[#F5A623]/15 p-4 text-[13px] text-[#1A1A1A]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A623]" />
            <div>
              <p className="font-medium">Supabase not connected yet</p>
              <p className="mt-1 text-[#646863]">
                Copy <code className="font-mono text-[12px]">.env.example</code> to{' '}
                <code className="font-mono text-[12px]">.env</code>, paste your
                project URL &amp; anon key, run{' '}
                <code className="font-mono text-[12px]">supabase/schema.sql</code>,
                and create your first user under Authentication → Users.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nitecraftstudio.com"
              className="editorial-input"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="editorial-input"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !isSupabaseConfigured}
            className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#F5A623] py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] transition-colors hover:bg-[#E59615] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              'Sign In to Admin'
            )}
          </button>
        </form>
      </div>

      <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
        Protected by Supabase Auth &amp; Row Level Security
      </p>
    </div>
  );
}
