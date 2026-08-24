import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell.jsx';
import Button from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

export default function Login() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      setError('Admin credentials are not configured. Copy .env.example to .env and fill it in.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const emailMatch = form.email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
      const passwordMatch = form.password === ADMIN_PASSWORD;

      if (emailMatch && passwordMatch) {
        if (form.remember) {
          try { localStorage.setItem('yb.admin.session', '1'); } catch { /* ignore */ }
        }
        navigate('/dashboard');
      } else {
        setError('Wrong email or password. Try again.');
        setLoading(false);
      }
    }, 350);
  };

  return (
    <AuthShell
      title={t('auth.loginTitle')}
      subtitle={t('auth.loginSubtitle')}
      footer={
        <p className="text-center text-xs text-ink-400 inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          Admin access only.
        </p>
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          id="email"
          type="email"
          required
          label={t('auth.email')}
          placeholder="admin@yourbrand.co"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <Input
          id="password"
          type="password"
          required
          label={t('auth.password')}
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
        />

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5 text-sm text-rose-700">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 text-ink-600">
            <input
              type="checkbox"
              className="rounded border-ink-300 text-brand-600 focus:ring-brand-500"
              checked={form.remember}
              onChange={(e) => setForm((f) => ({ ...f, remember: e.target.checked }))}
            />
            {t('auth.remember')}
          </label>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center"
          rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}
          disabled={loading}
        >
          {loading ? t('common.loading') : t('auth.signIn')}
        </Button>
      </form>
    </AuthShell>
  );
}
