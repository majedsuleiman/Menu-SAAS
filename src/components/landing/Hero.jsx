import { ArrowRight, PlayCircle, Sparkles, Star } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import MenuMockup from './MenuMockup.jsx';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[520px] grid-bg opacity-60 pointer-events-none" />

      <div className="container-app relative pt-16 sm:pt-20 lg:pt-28 pb-10 sm:pb-14">
        <div className="mx-auto max-w-3xl text-center animate-fade-in-slow">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            {t('hero.eyebrow')}
          </span>
          <h1 className="heading-1 mt-5">{t('hero.title')}</h1>
          <p className="lead mt-6 mx-auto max-w-2xl">{t('hero.subtitle')}</p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button to="/register" variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}>
              {t('hero.ctaPrimary')}
            </Button>
            <Button href="#how" variant="secondary" size="lg" leftIcon={<PlayCircle className="h-4 w-4" />}>
              {t('hero.ctaSecondary')}
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 text-xs text-ink-500">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span>Loved by 1,200+ restaurants</span>
          </div>
        </div>

        <div className="relative mt-14 sm:mt-20 mx-auto max-w-5xl">
          <div className="absolute -inset-x-10 -top-10 h-64 bg-gradient-to-b from-brand-200/40 via-transparent to-transparent blur-3xl -z-10" />
          <MenuMockup />
        </div>
      </div>
    </section>
  );
}
