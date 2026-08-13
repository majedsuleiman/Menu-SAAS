import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

export default function HowItWorks() {
  const { t } = useI18n();
  const steps = t('how.steps');
  return (
    <Section id="how" className="bg-white border-y border-ink-100">
      <SectionHeader eyebrow={t('how.eyebrow')} title={t('how.title')} />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.title} className="relative rounded-2xl border border-ink-100 bg-cream-50/50 p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-cream-50 text-sm font-semibold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="h-px flex-1 bg-ink-100" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-ink-900">{s.title}</h3>
            <p className="mt-2 text-sm text-ink-500 leading-relaxed">{s.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
