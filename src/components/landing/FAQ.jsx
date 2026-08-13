import { useState } from 'react';
import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export default function FAQ() {
  const { t } = useI18n();
  const items = t('faq.items');
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" className="bg-white border-t border-ink-100">
      <SectionHeader eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
      <div className="mt-12 mx-auto max-w-2xl divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-cream-50/50">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-start hover:bg-white/70 transition"
              >
                <span className="text-sm font-medium text-ink-900">{it.q}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-ink-100 bg-white text-ink-500">
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
              <div className={cn('overflow-hidden transition-all', isOpen ? 'max-h-40' : 'max-h-0')}>
                <p className="px-5 pb-5 text-sm text-ink-500 leading-relaxed">{it.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
