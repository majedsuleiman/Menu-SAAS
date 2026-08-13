import Logo from '../ui/Logo.jsx';
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

export default function Footer() {
  const { t } = useI18n();

  const cols = [
    {
      title: t('footer.product'),
      items: [
        { label: t('footer.links.features'), href: '#features' },
        { label: t('footer.links.pricing'), href: '#pricing' },
        { label: t('footer.links.changelog'), href: '#' }
      ]
    },
    {
      title: t('footer.company'),
      items: [
        { label: t('footer.links.about'), href: '#' },
        { label: t('footer.links.contact'), href: '#' },
        { label: t('footer.links.careers'), href: '#' }
      ]
    },
    {
      title: t('footer.legal'),
      items: [
        { label: t('footer.links.privacy'), href: '#' },
        { label: t('footer.links.terms'), href: '#' },
        { label: t('footer.links.security'), href: '#' }
      ]
    }
  ];

  return (
    <footer className="border-t border-ink-100 bg-cream-100">
      <div className="container-app py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-ink-500 leading-relaxed">{t('footer.tagline')}</p>
            <div className="mt-5">
              <LanguageSwitcher />
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} className="text-sm text-ink-600 hover:text-ink-900">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} YourBrand. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-3 text-xs text-ink-400">
            <span>Made for restaurants that care.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
