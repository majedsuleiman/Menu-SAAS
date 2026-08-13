import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

export default function FinalCTA() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="container-app">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-10 sm:p-14 text-cream-50">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.35),transparent_60%)]" />
          <div className="absolute -bottom-20 -end-20 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl" />
          <div className="relative">
            <h2 className="max-w-2xl text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1]">
              {t('finalCta.title')}
            </h2>
            <p className="mt-4 max-w-xl text-ink-100/80 text-lg leading-relaxed">{t('finalCta.subtitle')}</p>
            <div className="mt-8">
              <Button
                to="/register"
                variant="brand"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}
              >
                {t('finalCta.cta')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
