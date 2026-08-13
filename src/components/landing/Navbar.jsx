import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import LanguageSwitcher from '../ui/LanguageSwitcher.jsx';
import Button from '../ui/Button.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { cn } from '../../utils/cn.js';

export default function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') }
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled ? 'bg-cream-100/80 backdrop-blur-lg border-b border-ink-100/70' : 'bg-transparent'
      )}
    >
      <div className="container-app flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-ink-600 hover:text-ink-900 hover:bg-ink-100/70 transition"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          <Link to="/login" className="text-sm font-medium text-ink-700 hover:text-ink-900 px-3 py-2">
            {t('nav.login')}
          </Link>
          <Button to="/register" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />}>
            {t('nav.getStarted')}
          </Button>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-ink-700 hover:bg-ink-100"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-cream-100/95 backdrop-blur">
          <div className="container-app py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-ink-700 hover:bg-ink-100"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-ink-100 pt-3">
              <LanguageSwitcher />
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-ink-700 px-3 py-2">
                  {t('nav.login')}
                </Link>
                <Button to="/register" variant="primary" size="sm">
                  {t('nav.getStarted')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
