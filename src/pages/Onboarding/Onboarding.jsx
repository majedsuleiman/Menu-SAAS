import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, Globe2, Coins, ArrowRight, Sparkles, Check, Languages } from 'lucide-react';
import Logo from '../../components/ui/Logo.jsx';
import LanguageSwitcher from '../../components/ui/LanguageSwitcher.jsx';
import Button from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { countries, currencies, countryToCurrency } from '../../data/mockData.js';
import { cn } from '../../utils/cn.js';

export default function Onboarding() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name_en: 'Bloom Coffee',
    name_ar: 'بلوم كوفي',
    country: 'Jordan',
    currency: 'JOD',
    defaultLanguage: 'en'
  });
  const [loading, setLoading] = useState(false);

  const onCountry = (country) => {
    setForm((f) => ({ ...f, country, currency: countryToCurrency[country] || f.currency }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/dashboard'), 500);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <header className="border-b border-ink-100 bg-cream-100/85 backdrop-blur">
        <div className="container-app flex h-16 items-center justify-between">
          <Logo />
          <LanguageSwitcher />
        </div>
      </header>

      <main className="container-app py-14 lg:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 flex items-center gap-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex-1">
                <div className={cn('h-1.5 rounded-full', n === 1 ? 'bg-ink-900' : 'bg-ink-100')} />
                <p className={cn('mt-2 text-xs font-medium', n === 1 ? 'text-ink-900' : 'text-ink-400')}>
                  {['Restaurant', 'Menu', 'Publish'][n - 1]}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-ink-100 bg-white p-8 sm:p-10 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
              <Sparkles className="h-3.5 w-3.5" /> {t('onboarding.step', { current: 1, total: 3 })}
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink-900">{t('onboarding.title')}</h1>
            <p className="mt-2 text-ink-500">{t('onboarding.subtitle')}</p>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  id="rname-en"
                  label={`${t('onboarding.restaurantName')} (EN)`}
                  placeholder="Bloom Coffee"
                  required
                  leftIcon={<Store className="h-4 w-4" />}
                  value={form.name_en}
                  onChange={(e) => setForm((f) => ({ ...f, name_en: e.target.value }))}
                />
                <Input
                  id="rname-ar"
                  label={`${t('onboarding.restaurantName')} (AR)`}
                  placeholder="بلوم كوفي"
                  required
                  dir="rtl"
                  leftIcon={<Store className="h-4 w-4" />}
                  value={form.name_ar}
                  onChange={(e) => setForm((f) => ({ ...f, name_ar: e.target.value }))}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="label" htmlFor="country">{t('onboarding.country')}</label>
                  <div className="relative">
                    <Globe2 className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
                    <select
                      id="country"
                      className="input ps-10 pe-10 appearance-none bg-white"
                      value={form.country}
                      onChange={(e) => onCountry(e.target.value)}
                    >
                      {countries.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="label" htmlFor="currency">{t('onboarding.currency')}</label>
                  <div className="relative">
                    <Coins className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
                    <select
                      id="currency"
                      className="input ps-10 pe-10 appearance-none bg-white"
                      value={form.currency}
                      onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}
                    >
                      {currencies.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="label mb-2 flex items-center gap-2">
                  <Languages className="h-4 w-4 text-ink-400" />
                  {t('onboarding.defaultLanguage')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'en', label: 'English', hint: 'LTR' },
                    { id: 'ar', label: 'العربية', hint: 'RTL' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, defaultLanguage: opt.id }))}
                      className={cn(
                        'flex items-center justify-between rounded-xl border px-4 py-3 text-start transition',
                        form.defaultLanguage === opt.id
                          ? 'border-ink-900 bg-ink-900 text-white shadow-soft'
                          : 'border-ink-100 bg-white text-ink-700 hover:border-ink-200'
                      )}
                    >
                      <span className="font-medium">{opt.label}</span>
                      <span className={cn('text-xs', form.defaultLanguage === opt.id ? 'text-ink-100/70' : 'text-ink-400')}>
                        {opt.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4">
                <p className="text-sm font-medium text-brand-900">{t('onboarding.tipTitle')}</p>
                <ul className="mt-2 space-y-1 text-xs text-brand-800/80">
                  {[t('onboarding.tips.0'), t('onboarding.tips.1'), t('onboarding.tips.2')].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center"
                  rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}
                  disabled={loading}
                >
                  {loading ? t('common.loading') : t('onboarding.continue')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
