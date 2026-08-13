import { useState } from 'react';
import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { Check, Sparkles } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { cn } from '../../utils/cn.js';

export default function Pricing() {
  const { t } = useI18n();
  const [yearly, setYearly] = useState(false);

  const priceFor = (plan) => {
    if (plan === 'starter') return t('pricing.plans.starter.price');
    if (plan === 'business') return t('pricing.plans.business.price');
    return yearly ? '$15' : '$19';
  };

  const plans = [
    { key: 'starter', highlighted: false, cta: t('pricing.ctaFree'), ctaVariant: 'secondary' },
    { key: 'pro', highlighted: true, cta: t('pricing.ctaPro'), ctaVariant: 'brand' },
    { key: 'business', highlighted: false, cta: t('pricing.ctaBusiness'), ctaVariant: 'secondary' }
  ];

  return (
    <Section id="pricing">
      <SectionHeader eyebrow={t('pricing.eyebrow')} title={t('pricing.title')} subtitle={t('pricing.subtitle')} />

      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="inline-flex items-center rounded-full border border-ink-100 bg-white p-1">
          <button
            onClick={() => setYearly(false)}
            className={cn(
              'px-4 py-1.5 text-sm font-medium rounded-full transition',
              !yearly ? 'bg-ink-900 text-white' : 'text-ink-600'
            )}
          >
            {t('pricing.monthly')}
          </button>
          <button
            onClick={() => setYearly(true)}
            className={cn(
              'px-4 py-1.5 text-sm font-medium rounded-full transition flex items-center gap-2',
              yearly ? 'bg-ink-900 text-white' : 'text-ink-600'
            )}
          >
            {t('pricing.yearly')}
            <span className="text-[10px] bg-brand-500 text-white px-1.5 py-0.5 rounded-full">
              {t('pricing.save')}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
        {plans.map((p) => {
          const features = t(`pricing.plans.${p.key}.features`);
          return (
            <div
              key={p.key}
              className={cn(
                'relative flex flex-col rounded-2xl border p-8 transition',
                p.highlighted
                  ? 'border-brand-200 bg-white shadow-soft-lg ring-1 ring-brand-100'
                  : 'border-ink-100 bg-white/70'
              )}
            >
              {p.highlighted && (
                <span className="absolute -top-3 start-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-ink-900 text-cream-50 px-3 py-1 text-xs font-medium">
                  <Sparkles className="h-3 w-3" /> {t('pricing.popular')}
                </span>
              )}
              <p className="text-sm font-semibold text-ink-500">{t(`pricing.plans.${p.key}.name`)}</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-semibold text-ink-900">{priceFor(p.key)}</span>
                {p.key === 'pro' && <span className="text-sm text-ink-500">{t('pricing.perMonth')}</span>}
              </div>
              <p className="mt-3 text-sm text-ink-500">{t(`pricing.plans.${p.key}.description`)}</p>

              <ul className="mt-6 space-y-3 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-700">
                    <Check className="mt-0.5 h-4 w-4 text-brand-700" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  to="/register"
                  variant={p.ctaVariant}
                  size="lg"
                  className="w-full justify-center"
                >
                  {p.cta}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
