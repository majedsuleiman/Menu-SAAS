import { Layers, Copy, QrCode, Building2, BarChart3, Palette } from 'lucide-react';
import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

const iconMap = {
  builder: Layers,
  multi: Copy,
  qr: QrCode,
  branches: Building2,
  analytics: BarChart3,
  themes: Palette
};

export default function Features() {
  const { t } = useI18n();
  const keys = ['builder', 'multi', 'qr', 'branches', 'analytics', 'themes'];

  return (
    <Section id="features">
      <SectionHeader
        eyebrow={t('features.eyebrow')}
        title={t('features.title')}
        subtitle={t('features.subtitle')}
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {keys.map((k) => {
          const Icon = iconMap[k];
          return (
            <div
              key={k}
              className="group card card-hover p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600 transition">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink-900">{t(`features.items.${k}.title`)}</h3>
              <p className="mt-2 text-sm text-ink-500 leading-relaxed">{t(`features.items.${k}.description`)}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
