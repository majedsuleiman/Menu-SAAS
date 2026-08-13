import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Check } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell.jsx';
import Button from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { cn } from '../../utils/cn.js';

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.4 13.5 17.7 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.3 5.7c4.3-4 6.7-9.9 6.7-17.4z"/>
      <path fill="#FBBC05" d="M10.4 28.6c-.5-1.4-.7-2.9-.7-4.6 0-1.6.3-3.2.7-4.6l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.6 10.7l7.8-6.1z"/>
      <path fill="#34A853" d="M24 48c6.5 0 12-2.2 15.9-5.9l-7.3-5.7c-2 1.4-4.6 2.2-8.6 2.2-6.3 0-11.6-4-13.6-9.9l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/>
    </svg>
  );
}

function passwordScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function Register() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const score = passwordScore(form.password);
  const mismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const onSubmit = (e) => {
    e.preventDefault();
    if (mismatch) return;
    setLoading(true);
    setTimeout(() => navigate('/onboarding'), 500);
  };

  return (
    <AuthShell
      title={t('auth.registerTitle')}
      subtitle={t('auth.registerSubtitle')}
      footer={
        <p className="text-center">
          {t('auth.haveAccount')}{' '}
          <Link to="/login" className="link font-medium">{t('auth.login')}</Link>
        </p>
      }
    >
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          id="name"
          required
          label={t('auth.fullName')}
          placeholder="Layla Al-Rashid"
          leftIcon={<User className="h-4 w-4" />}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <Input
          id="email"
          type="email"
          required
          label={t('auth.email')}
          placeholder="you@restaurant.com"
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <div>
          <Input
            id="password"
            type="password"
            required
            label={t('auth.password')}
            placeholder="At least 8 characters"
            leftIcon={<Lock className="h-4 w-4" />}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />
          {form.password && (
            <div className="mt-2 flex items-center gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={cn(
                    'h-1 flex-1 rounded-full transition',
                    i <= score
                      ? score < 2
                        ? 'bg-red-400'
                        : score < 3
                        ? 'bg-amber-400'
                        : 'bg-brand-500'
                      : 'bg-ink-100'
                  )}
                />
              ))}
            </div>
          )}
        </div>
        <Input
          id="confirm"
          type="password"
          required
          label={t('auth.confirmPassword')}
          placeholder="••••••••"
          leftIcon={<Lock className="h-4 w-4" />}
          value={form.confirm}
          onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
          error={mismatch ? 'Passwords do not match' : undefined}
          rightIcon={!mismatch && form.confirm ? <Check className="h-4 w-4 text-brand-600" /> : undefined}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center"
          rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}
          disabled={loading}
        >
          {loading ? t('common.loading') : t('auth.createAccount')}
        </Button>

        <div className="relative py-2 text-center text-xs text-ink-400">
          <div className="absolute inset-x-0 top-1/2 h-px bg-ink-100" />
          <span className="relative bg-cream-100 px-3">{t('auth.orContinue')}</span>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="w-full justify-center"
          leftIcon={<GoogleIcon />}
        >
          {t('auth.google')}
        </Button>

        <p className="text-center text-xs text-ink-400">{t('auth.terms')}</p>
      </form>
    </AuthShell>
  );
}
