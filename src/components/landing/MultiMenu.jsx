import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { Sun, Coffee, Sparkles, Moon } from 'lucide-react';

const cards = [
  { title: 'Breakfast', desc: 'Weekdays until 11am', icon: Sun, tone: 'from-amber-400 to-amber-600' },
  { title: 'Main', desc: 'Daily 11am — late', icon: Coffee, tone: 'from-brand-500 to-brand-700' },
  { title: 'Drinks', desc: 'Espresso, iced, seasonal', icon: Sparkles, tone: 'from-ink-700 to-ink-900' },
  { title: 'Ramadan', desc: 'Iftar & suhoor', icon: Moon, tone: 'from-brand-700 to-ink-800' }
];

export default function MultiMenu() {
  const { t } = useI18n();
  return (
    <Section id="multi" className="bg-white border-y border-ink-100">
      <SectionHeader eyebrow={t('multi.eyebrow')} title={t('multi.title')} subtitle={t('multi.subtitle')} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.title} className="group card card-hover overflow-hidden">
            <div className={`h-28 bg-gradient-to-br ${c.tone} relative`}>
              <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
              <div className="absolute bottom-3 start-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/25 backdrop-blur text-white ring-1 ring-white/40">
                <c.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-ink-900">{c.title}</p>
                <span className="badge-neutral text-[10px]">Live</span>
              </div>
              <p className="mt-1 text-xs text-ink-500">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
