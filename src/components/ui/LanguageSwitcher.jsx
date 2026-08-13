import { Languages } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { cn } from '../../utils/cn.js';

export default function LanguageSwitcher({ className, compact = false }) {
  const { lang, setLang } = useI18n();

  const toggle = () => setLang(lang === 'en' ? 'ar' : 'en');

  if (compact) {
    return (
      <button
        onClick={toggle}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-ink-700 hover:bg-ink-100',
          className
        )}
        aria-label="Change language"
      >
        <Languages className="h-4 w-4" />
        <span className="uppercase tracking-wide">{lang === 'en' ? 'AR' : 'EN'}</span>
      </button>
    );
  }

  return (
    <div className={cn('inline-flex items-center rounded-full border border-ink-100 bg-white p-0.5 text-xs font-medium', className)}>
      <button
        onClick={() => setLang('en')}
        className={cn('px-3 py-1 rounded-full transition', lang === 'en' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900')}
      >
        EN
      </button>
      <button
        onClick={() => setLang('ar')}
        className={cn('px-3 py-1 rounded-full transition', lang === 'ar' ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900')}
      >
        AR
      </button>
    </div>
  );
}
