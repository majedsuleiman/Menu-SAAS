import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Instagram,
  Phone,
  Globe,
  ChevronRight,
  Tag,
  Sparkles,
  ArrowUpRight,
  X
} from 'lucide-react';
import {
  business,
  menus,
  getCategoriesByMenu,
  getAllProductsForMenu,
  getDiscountedProducts,
  themeById
} from '../../data/mockData.js';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { localized } from '../../utils/i18nField.js';
import LanguageSwitcher from '../../components/ui/LanguageSwitcher.jsx';
import { cn } from '../../utils/cn.js';

// Hex utilities to derive gradient stops for the theme
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function mix(hex, target, ratio) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  const r = Math.round(a.r * (1 - ratio) + b.r * ratio);
  const g = Math.round(a.g * (1 - ratio) + b.g * ratio);
  const bl = Math.round(a.b * (1 - ratio) + b.b * ratio);
  return `rgb(${r}, ${g}, ${bl})`;
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function PublicMenu() {
  const { businessSlug, menuSlug } = useParams();
  const { t, lang, setLang } = useI18n();

  const menu = useMemo(
    () => menus.find((m) => m.slug === menuSlug) || menus[0],
    [menuSlug]
  );
  const categories = useMemo(() => getCategoriesByMenu(menu.id), [menu.id]);
  const allProducts = useMemo(() => getAllProductsForMenu(menu.id), [menu.id]);
  const discounted = useMemo(() => getDiscountedProducts(menu.id), [menu.id]);
  const theme = themeById(menu.themeId);
  const primary = theme.color;

  const [q, setQ] = useState('');
  const [activeCat, setActiveCat] = useState(categories[0]?.id);
  const scrollRefs = useRef({});

  // Apply menu default language once on first mount if user hasn't chosen
  useEffect(() => {
    if (!localStorage.getItem('yb.lang') && menu.defaultLanguage) {
      setLang(menu.defaultLanguage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menu.id]);

  // Track active category on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveCat(visible.target.dataset.cat);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
    );
    Object.values(scrollRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [categories.length]);

  const grouped = useMemo(() => {
    return categories.map((c) => ({
      ...c,
      items: allProducts.filter((p) => p.categoryId === c.id && matches(p, q, lang))
    }));
  }, [categories, allProducts, q, lang]);

  const jumpTo = (id) => {
    const el = scrollRefs.current[id];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const heroBg = `linear-gradient(135deg, ${mix(primary, '#0b0e0d', 0.15)}, ${mix(primary, '#000000', 0.55)})`;
  const totalHits = grouped.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="min-h-screen bg-cream-50" style={{ '--menu-primary': primary }}>
      {/* Ambient background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 40% at 50% -10%, ${rgba(primary, 0.18)}, transparent 60%)`
        }}
      />

      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: heroBg }} />
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.35), transparent 45%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.15), transparent 45%)'
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 pt-8 pb-24 text-cream-50">
          <div className="flex items-center justify-between">
            <a href="/" className="text-[11px] font-medium uppercase tracking-widest text-white/70 inline-flex items-center gap-1 hover:text-white">
              yourbrand.app
            </a>
            <LanguageSwitcher />
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div
              className="inline-flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ring-white/25 text-xl font-semibold shadow-soft-lg"
              style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
            >
              {business.logoInitials}
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-widest text-white/70">
                {localized(business, 'name', lang)}
              </p>
              <h1 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                {localized(menu, 'name', lang)}
              </h1>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/70">
            <Info icon={MapPin}>Amman, Jordan</Info>
            <Info icon={Phone}>+962 6 000 0000</Info>
            <Info icon={Instagram}>@bloomcoffee</Info>
            <Info icon={Globe}>bloomcoffee.co</Info>
          </div>
        </div>
      </header>

      {/* Sticky category nav + search */}
      <div className="sticky top-0 z-30 -mt-8">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-2xl border border-ink-100 bg-white/95 backdrop-blur shadow-soft-lg">
            <div className="p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
                <input
                  type="text"
                  placeholder={t('publicMenu.searchPlaceholder')}
                  className="w-full rounded-xl border border-ink-100 bg-cream-50 ps-10 pe-9 py-3 text-sm placeholder:text-ink-400 focus:border-ink-900 focus:outline-none focus:ring-4"
                  style={{ boxShadow: q ? `0 0 0 4px ${rgba(primary, 0.12)}` : undefined }}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
                {q && (
                  <button
                    className="absolute inset-y-0 end-2.5 my-auto h-6 w-6 rounded-lg bg-ink-100 text-ink-500 hover:bg-ink-200 grid place-items-center"
                    onClick={() => setQ('')}
                    aria-label="Clear"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
            <div className="-mx-1 overflow-x-auto scrollbar-none">
              <div className="flex items-center gap-1.5 px-3 pb-3">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => jumpTo(c.id)}
                    className={cn(
                      'shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition border',
                      c.id === activeCat
                        ? 'text-white border-transparent shadow-soft'
                        : 'text-ink-700 border-ink-100 bg-white hover:bg-ink-50'
                    )}
                    style={
                      c.id === activeCat
                        ? { background: primary }
                        : undefined
                    }
                  >
                    {localized(c, 'name', lang)}
                    <span
                      className={cn(
                        'ms-1.5 text-xs',
                        c.id === activeCat ? 'text-white/70' : 'text-ink-400'
                      )}
                    >
                      {c.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="relative mx-auto max-w-3xl px-5 pt-6 pb-24">
        {/* Search results (flat) */}
        {q ? (
          <SearchResults grouped={grouped} totalHits={totalHits} lang={lang} primary={primary} t={t} />
        ) : (
          <>
            {/* Specials — pinned at the very top */}
            {discounted.length > 0 && (
              <SpecialsSection items={discounted} lang={lang} primary={primary} t={t} />
            )}

            {/* Categories */}
            <div className={cn('space-y-10', discounted.length > 0 && 'mt-10')}>
              {grouped.map((cat) => (
                <section
                  key={cat.id}
                  data-cat={cat.id}
                  ref={(el) => (scrollRefs.current[cat.id] = el)}
                  className="scroll-mt-40"
                >
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-xl font-semibold text-ink-900 tracking-tight">
                      {localized(cat, 'name', lang)}
                    </h2>
                    <span className="text-xs text-ink-400">{cat.items.length} {t('publicMenu.items')}</span>
                  </div>
                  <div
                    className="mt-2 h-px w-16"
                    style={{ background: `linear-gradient(to right, ${primary}, transparent)` }}
                  />
                  <div className="mt-5 space-y-3">
                    {cat.items.length === 0 ? (
                      <p className="text-sm text-ink-400">—</p>
                    ) : (
                      cat.items.map((p) => (
                        <ProductRow key={p.id} product={p} lang={lang} primary={primary} t={t} />
                      ))
                    )}
                  </div>
                </section>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-ink-100 bg-white">
        <div className="mx-auto max-w-3xl px-5 py-6 flex items-center justify-between text-xs text-ink-400">
          <span>{t('publicMenu.poweredBy')}</span>
          <a href="/" className="inline-flex items-center gap-1 text-ink-500 hover:text-ink-800">
            yourbrand.app <ChevronRight className="h-3.5 w-3.5 rtl-flip" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function Info({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function matches(p, q, lang) {
  if (!q) return true;
  const needle = q.toLowerCase();
  return (
    (localized(p, 'name', lang) || '').toLowerCase().includes(needle) ||
    (localized(p, 'description', lang) || '').toLowerCase().includes(needle)
  );
}

// ------------------- Specials -------------------

function SpecialsSection({ items, lang, primary, t }) {
  return (
    <section className="relative">
      <div
        className="rounded-3xl p-5 sm:p-6 text-white shadow-soft-lg overflow-hidden relative"
        style={{
          background: `linear-gradient(135deg, ${primary}, ${mix(primary, '#000000', 0.5)})`
        }}
      >
        <div className="absolute -top-16 -end-16 h-56 w-56 rounded-full opacity-40 blur-3xl" style={{ background: rgba('#ffffff', 0.35) }} />
        <div className="relative flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" /> {t('publicMenu.specialsTitle')}
            </div>
            <h2 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight">
              {t('publicMenu.specialsHeadline')}
            </h2>
            <p className="mt-1 text-sm text-white/80">{t('publicMenu.specialsSubtitle')}</p>
          </div>
        </div>

        <div className="relative mt-5 -mx-1 overflow-x-auto scrollbar-none">
          <div className="flex gap-3 px-1 pb-1 snap-x snap-mandatory">
            {items.map((p) => {
              const pct = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
              return (
                <article
                  key={p.id}
                  className="snap-start shrink-0 w-64 rounded-2xl overflow-hidden bg-white text-ink-900 shadow-soft-md"
                >
                  <div className={cn('relative h-32 bg-gradient-to-br', p.tone)}>
                    <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
                    <div className="absolute top-2 end-2 rounded-full bg-white/95 text-amber-800 px-2 py-0.5 text-[10px] font-bold shadow-soft">
                      -{pct}%
                    </div>
                  </div>
                  <div className="p-3.5">
                    <p className="text-sm font-semibold truncate">{localized(p, 'name', lang)}</p>
                    <p className="mt-0.5 text-xs text-ink-500 line-clamp-2">{localized(p, 'description', lang)}</p>
                    <div className="mt-3 flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-semibold" style={{ color: primary }}>
                          {p.price.toFixed(2)}
                        </span>
                        <span className="text-xs text-ink-400 line-through">{p.originalPrice.toFixed(2)}</span>
                        <span className="text-[11px] font-medium text-ink-500">{business.currency}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ------------------- Product Row -------------------

function ProductRow({ product: p, lang, primary, t }) {
  const discounted = p.originalPrice && p.originalPrice > p.price;
  const tag = localized(p, 'tag', lang);
  const pct = discounted ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;

  return (
    <article
      className={cn(
        'group relative flex gap-4 rounded-2xl border border-ink-100 bg-white p-3 sm:p-3.5 transition',
        !p.available && 'opacity-70'
      )}
      style={{ boxShadow: '0 1px 2px rgba(15,23,21,0.04), 0 6px 20px rgba(15,23,21,0.03)' }}
    >
      <div
        className={cn(
          'h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-xl bg-gradient-to-br relative overflow-hidden ring-1 ring-black/[0.04]',
          p.tone
        )}
      >
        <div className="absolute inset-0 opacity-25 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
        {tag && !discounted && (
          <div
            className="absolute top-1.5 start-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold shadow-soft text-white"
            style={{ background: primary }}
          >
            {tag}
          </div>
        )}
        {discounted && (
          <div className="absolute top-1.5 start-1.5 rounded-full bg-white/95 text-amber-800 px-1.5 py-0.5 text-[10px] font-bold shadow-soft inline-flex items-center gap-1">
            <Tag className="h-2.5 w-2.5" /> -{pct}%
          </div>
        )}
        {!p.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink-900/55 backdrop-blur-[1px]">
            <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-ink-900">
              {t('publicMenu.unavailable')}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15px] sm:text-base font-semibold text-ink-900 leading-snug">
              {localized(p, 'name', lang)}
            </h3>
            <div className="flex flex-col items-end shrink-0">
              {discounted && (
                <span className="text-[11px] text-ink-400 line-through leading-none">
                  {p.originalPrice.toFixed(2)}
                </span>
              )}
              <div className="flex items-baseline gap-1 leading-none">
                <span
                  className="text-base sm:text-lg font-semibold"
                  style={{ color: discounted ? primary : '#141817' }}
                >
                  {p.price.toFixed(2)}
                </span>
                <span className="text-[11px] font-medium text-ink-500">{business.currency}</span>
              </div>
            </div>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-ink-500 leading-relaxed line-clamp-2">
            {localized(p, 'description', lang)}
          </p>
        </div>
      </div>
    </article>
  );
}

// ------------------- Search Results -------------------

function SearchResults({ grouped, totalHits, lang, primary, t }) {
  const items = grouped.flatMap((g) => g.items);
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-semibold text-ink-900 tracking-tight">
          {t('publicMenu.searchResults')}
        </h2>
        <span className="text-xs text-ink-400">{totalHits} {t('publicMenu.items')}</span>
      </div>
      <div className="mt-5 space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 bg-white/70 p-10 text-center text-sm text-ink-500">
            {t('publicMenu.noResults')}
          </div>
        ) : (
          items.map((p) => <ProductRow key={p.id} product={p} lang={lang} primary={primary} t={t} />)
        )}
      </div>
    </section>
  );
}
