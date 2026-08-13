import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  GripVertical,
  Pencil,
  Trash2,
  Eye,
  Send,
  Search,
  Check,
  Palette,
  Settings2,
  Layers,
  Tag,
  Languages,
  Sparkles
} from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import Modal from '../../components/ui/Modal.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import {
  getMenuById,
  getCategoriesByMenu,
  getProductsByCategory,
  business,
  menuThemes,
  themeById
} from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';
import { cn } from '../../utils/cn.js';

export default function MenuBuilder() {
  const { id } = useParams();
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const baseMenu = getMenuById(id);

  const [menu, setMenu] = useState(() =>
    baseMenu ? { ...baseMenu } : null
  );
  const [tab, setTab] = useState('content');
  const categories = useMemo(() => getCategoriesByMenu(id), [id]);
  const [activeCat, setActiveCat] = useState(categories[0]?.id);
  const products = useMemo(() => getProductsByCategory(activeCat), [activeCat]);
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  if (!menu) {
    return (
      <div className="card p-10 text-center">
        <p className="text-ink-500">Menu not found.</p>
        <Link to="/dashboard/menus" className="link mt-3 inline-block">{t('dashboard.builder.backToMenus')}</Link>
      </div>
    );
  }

  const theme = themeById(menu.themeId);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/dashboard/menus" className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
            <ArrowLeft className="h-4 w-4 rtl-flip" />
            {t('dashboard.builder.backToMenus')}
          </Link>
          <div className="mt-2 flex items-center gap-3">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${theme.accentClass} text-white text-xs font-semibold shadow-soft`}
            >
              {(localized(menu, 'name', lang) || 'M').slice(0, 2).toUpperCase()}
            </span>
            <h1 className="text-2xl font-semibold text-ink-900 tracking-tight">{localized(menu, 'name', lang)}</h1>
            <Badge
              variant={menu.status === 'published' ? 'success' : menu.status === 'draft' ? 'neutral' : 'warn'}
              dot
            >
              {t(`dashboard.menus.status.${menu.status}`)}
            </Badge>
          </div>
          <p className="text-sm text-ink-500 mt-1">{localized(business, 'name', lang)} • Auto-saving</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to={`/menu/${business.slug}/${menu.slug}`}
            target="_blank"
            className="btn-secondary btn-md"
          >
            <Eye className="h-4 w-4" /> {t('dashboard.builder.preview')}
          </Link>
          <Button
            variant="brand"
            leftIcon={<Send className="h-4 w-4" />}
            onClick={() => toast(t('dashboard.builder.publishedToast'), { title: 'Success', type: 'success' })}
          >
            {t('dashboard.builder.publish')}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex items-center gap-1 rounded-xl border border-ink-100 bg-white p-1 shadow-soft">
        {[
          { id: 'content', label: t('dashboard.builder.tabs.content'), icon: Layers },
          { id: 'discounts', label: t('dashboard.builder.tabs.discounts'), icon: Tag },
          { id: 'design', label: t('dashboard.builder.tabs.design'), icon: Palette },
          { id: 'settings', label: t('dashboard.builder.tabs.settings'), icon: Settings2 }
        ].map((tb) => (
          <button
            key={tb.id}
            onClick={() => setTab(tb.id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition',
              tab === tb.id ? 'bg-ink-900 text-cream-50' : 'text-ink-600 hover:bg-ink-100'
            )}
          >
            <tb.icon className="h-3.5 w-3.5" />
            {tb.label}
          </button>
        ))}
      </div>

      {tab === 'content' && (
        <ContentTab
          categories={categories}
          activeCat={activeCat}
          setActiveCat={setActiveCat}
          products={products}
          setAddProductOpen={setAddProductOpen}
          setEditingProduct={setEditingProduct}
          theme={theme}
        />
      )}

      {tab === 'discounts' && <DiscountsTab menuId={id} theme={theme} />}
      {tab === 'design' && <DesignTab menu={menu} setMenu={setMenu} />}
      {tab === 'settings' && <SettingsTab menu={menu} setMenu={setMenu} />}

      <ProductModal
        open={addProductOpen || !!editingProduct}
        onClose={() => {
          setAddProductOpen(false);
          setEditingProduct(null);
        }}
        product={editingProduct}
      />
    </div>
  );
}

// ------------------------ Content tab ------------------------

function ContentTab({ categories, activeCat, setActiveCat, products, setAddProductOpen, setEditingProduct, theme }) {
  const { t, lang } = useI18n();

  return (
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <aside className="card p-4 h-fit">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            {t('dashboard.builder.categories')}
          </p>
          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100" aria-label="Add category">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <ul className="space-y-1">
          {categories.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setActiveCat(c.id)}
                className={cn(
                  'group w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition',
                  c.id === activeCat ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-100'
                )}
              >
                <GripVertical
                  className={cn('h-3.5 w-3.5 opacity-0 group-hover:opacity-100', c.id === activeCat && 'opacity-70')}
                />
                <span className="flex-1 text-start">{localized(c, 'name', lang)}</span>
                <span className={cn('text-xs', c.id === activeCat ? 'text-ink-100/70' : 'text-ink-400')}>{c.count}</span>
              </button>
            </li>
          ))}
        </ul>
        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-ink-200 px-3 py-2 text-sm text-ink-500 hover:bg-ink-50">
          <Plus className="h-3.5 w-3.5" /> {t('dashboard.builder.addCategory')}
        </button>
      </aside>

      <section className="card">
        <div className="flex items-center justify-between p-5 border-b border-ink-100">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              {t('dashboard.builder.products')}
            </p>
            <p className="mt-1 text-sm font-medium text-ink-900">
              {localized(categories.find((c) => c.id === activeCat), 'name', lang)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-52 hidden sm:block">
              <Input placeholder="Search dishes" leftIcon={<Search className="h-4 w-4" />} />
            </div>
            <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setAddProductOpen(true)}>
              {t('dashboard.builder.addProduct')}
            </Button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="p-14 text-center">
            <p className="text-ink-500">{t('dashboard.builder.selectCategory')}</p>
          </div>
        ) : (
          <ul className="divide-y divide-ink-100">
            {products.map((p) => {
              const discounted = p.originalPrice && p.originalPrice > p.price;
              return (
                <li key={p.id} className="group flex items-center gap-4 p-4 hover:bg-cream-50 transition">
                  <GripVertical className="h-4 w-4 text-ink-300 opacity-0 group-hover:opacity-100" />
                  <div className={`h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br ${p.tone}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-ink-900 truncate">{localized(p, 'name', lang)}</p>
                      {discounted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-semibold">
                          <Tag className="h-3 w-3" /> {Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}% OFF
                        </span>
                      )}
                      {p.available ? (
                        <Badge variant="success" className="text-[10px]">{t('dashboard.builder.available')}</Badge>
                      ) : (
                        <Badge variant="neutral" className="text-[10px]">{t('dashboard.builder.unavailable')}</Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-ink-500 truncate">{localized(p, 'description', lang)}</p>
                  </div>
                  <div className="hidden sm:flex items-baseline gap-2 whitespace-nowrap">
                    {discounted && <span className="text-xs text-ink-400 line-through">{p.originalPrice.toFixed(2)}</span>}
                    <span className="text-sm font-semibold text-ink-900">
                      {p.price.toFixed(2)} <span className="text-ink-500 text-xs font-medium">{business.currency}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingProduct(p)}
                      className="rounded-lg p-2 text-ink-500 hover:bg-ink-100"
                      aria-label="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button className="rounded-lg p-2 text-ink-500 hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

// ------------------------ Discounts tab ------------------------

import { getDiscountedProducts } from '../../data/mockData.js';

function DiscountsTab({ menuId, theme }) {
  const { t, lang } = useI18n();
  const discounted = getDiscountedProducts(menuId);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="card">
        <div className="flex items-center justify-between p-5 border-b border-ink-100">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              {t('dashboard.builder.discounts.title')}
            </p>
            <p className="mt-1 text-sm font-medium text-ink-900">
              {discounted.length} {t('dashboard.builder.discounts.count')}
            </p>
          </div>
          <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
            {t('dashboard.builder.discounts.add')}
          </Button>
        </div>

        {discounted.length === 0 ? (
          <div className="p-14 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
              <Tag className="h-5 w-5" />
            </div>
            <p className="mt-4 text-sm font-medium text-ink-900">{t('dashboard.builder.discounts.emptyTitle')}</p>
            <p className="mt-1 text-ink-500 text-sm">{t('dashboard.builder.discounts.emptySubtitle')}</p>
          </div>
        ) : (
          <ul className="divide-y divide-ink-100">
            {discounted.map((p) => {
              const pct = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
              return (
                <li key={p.id} className="flex items-center gap-4 p-4">
                  <div className={`h-14 w-14 shrink-0 rounded-xl bg-gradient-to-br ${p.tone} relative overflow-hidden`}>
                    <span className="absolute top-1 end-1 rounded-full bg-white/95 text-amber-800 px-1.5 py-0.5 text-[9px] font-bold">
                      -{pct}%
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-900 truncate">{localized(p, 'name', lang)}</p>
                    <p className="text-xs text-ink-500 truncate">
                      {localized(p, `categoryName`, lang) || ''}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-ink-400 line-through">{p.originalPrice.toFixed(2)}</span>
                    <span className="text-sm font-semibold text-brand-700">
                      {p.price.toFixed(2)} <span className="text-ink-500 text-xs font-medium">{business.currency}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <aside className="card p-5 h-fit">
        <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
          <Sparkles className="h-3.5 w-3.5" /> {t('dashboard.builder.discounts.tipTitle')}
        </div>
        <p className="mt-2 text-sm text-ink-700 font-medium">{t('dashboard.builder.discounts.previewTitle')}</p>
        <div className="mt-4 rounded-2xl border border-ink-100 overflow-hidden">
          <div
            className="p-4 text-white"
            style={{ background: `linear-gradient(135deg, ${theme.color}, #111)` }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider opacity-90">
              <Tag className="h-3.5 w-3.5" /> {t('dashboard.builder.discounts.badge')}
            </div>
            <p className="mt-2 text-sm font-medium">{t('dashboard.builder.discounts.previewSubtitle')}</p>
          </div>
          <div className="p-4 bg-cream-50">
            <p className="text-xs text-ink-500">{t('dashboard.builder.discounts.appearHint')}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

// ------------------------ Design tab ------------------------

function DesignTab({ menu, setMenu }) {
  const { t, lang } = useI18n();
  const [customColor, setCustomColor] = useState(themeById(menu.themeId).color);
  const activeThemeId = menu.themeId;

  const setTheme = (id) => setMenu((m) => ({ ...m, themeId: id }));

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div className="card p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            {t('dashboard.builder.design.paletteTitle')}
          </p>
          <p className="mt-1 text-sm text-ink-500">{t('dashboard.builder.design.paletteHint')}</p>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {menuThemes.map((tm) => {
            const active = tm.id === activeThemeId;
            return (
              <button
                key={tm.id}
                onClick={() => setTheme(tm.id)}
                className={cn(
                  'group relative rounded-2xl border p-3 text-start transition',
                  active ? 'border-ink-900 shadow-soft-md ring-2 ring-ink-900/10' : 'border-ink-100 hover:border-ink-200'
                )}
              >
                <div className={`h-16 rounded-xl bg-gradient-to-br ${tm.accentClass}`} />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-ink-900">{tm.name}</span>
                  {active && <Check className="h-4 w-4 text-brand-700" />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 border-t border-ink-100 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
            {t('dashboard.builder.design.customTitle')}
          </p>
          <p className="mt-1 text-sm text-ink-500">{t('dashboard.builder.design.customHint')}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="relative">
              <input
                type="color"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                className="h-14 w-14 rounded-xl border-2 border-white shadow-soft cursor-pointer"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-4 w-4 rounded-full ring-1 ring-ink-200" style={{ background: customColor }} />
                <code className="text-sm font-mono text-ink-700">{customColor.toUpperCase()}</code>
              </div>
              <p className="mt-1 text-xs text-ink-500">{t('dashboard.builder.design.customHelp')}</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="card p-4 h-fit sticky top-24">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
          {t('dashboard.builder.design.previewTitle')}
        </p>
        <ThemePreview color={themeById(activeThemeId).color} menuName={localized(menu, 'name', lang)} />
      </aside>
    </div>
  );
}

function ThemePreview({ color, menuName }) {
  return (
    <div className="mt-3 rounded-2xl border border-ink-100 overflow-hidden bg-cream-50">
      <div className="p-4 text-white relative" style={{ background: `linear-gradient(135deg, ${color}, #111)` }}>
        <p className="text-[10px] font-medium uppercase tracking-widest opacity-80">Bloom Coffee</p>
        <p className="mt-1 text-lg font-semibold">{menuName}</p>
      </div>
      <div className="p-4 space-y-2 bg-white">
        <div className="flex items-center gap-3 rounded-xl p-2 bg-cream-50 border border-ink-100">
          <div className="h-10 w-10 rounded-lg" style={{ background: color, opacity: 0.85 }} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-ink-900">Spanish Latte</p>
            <p className="text-[10px] text-ink-500">Espresso, milk</p>
          </div>
          <span className="text-xs font-semibold" style={{ color }}>2.20 JOD</span>
        </div>
        <div className="flex items-center gap-3 rounded-xl p-2 bg-cream-50 border border-ink-100">
          <div className="h-10 w-10 rounded-lg" style={{ background: color, opacity: 0.6 }} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-ink-900">V60 Pour Over</p>
            <p className="text-[10px] text-ink-500">Single origin</p>
          </div>
          <span className="text-xs font-semibold" style={{ color }}>2.80 JOD</span>
        </div>
      </div>
    </div>
  );
}

// ------------------------ Settings tab ------------------------

function SettingsTab({ menu, setMenu }) {
  const { t } = useI18n();
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="card p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
          <Languages className="h-3.5 w-3.5" /> {t('dashboard.builder.settings.namesTitle')}
        </div>
        <p className="mt-1 text-sm text-ink-500">{t('dashboard.builder.settings.namesHint')}</p>
        <div className="mt-5 space-y-4">
          <Input
            label="Menu name (EN)"
            value={menu.name_en}
            onChange={(e) => setMenu((m) => ({ ...m, name_en: e.target.value }))}
          />
          <Input
            label="Menu name (AR)"
            dir="rtl"
            value={menu.name_ar}
            onChange={(e) => setMenu((m) => ({ ...m, name_ar: e.target.value }))}
          />
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
          <Languages className="h-3.5 w-3.5" /> {t('dashboard.builder.settings.defaultLangTitle')}
        </div>
        <p className="mt-1 text-sm text-ink-500">{t('dashboard.builder.settings.defaultLangHint')}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {[
            { id: 'en', label: 'English', hint: 'LTR' },
            { id: 'ar', label: 'العربية', hint: 'RTL' }
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMenu((m) => ({ ...m, defaultLanguage: opt.id }))}
              className={cn(
                'flex items-center justify-between rounded-xl border px-4 py-3 text-start transition',
                menu.defaultLanguage === opt.id
                  ? 'border-ink-900 bg-ink-900 text-white shadow-soft'
                  : 'border-ink-100 bg-white text-ink-700 hover:border-ink-200'
              )}
            >
              <span className="font-medium">{opt.label}</span>
              <span
                className={cn(
                  'text-xs',
                  menu.defaultLanguage === opt.id ? 'text-ink-100/70' : 'text-ink-400'
                )}
              >
                {opt.hint}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ------------------------ Product Modal ------------------------

function ProductModal({ open, onClose, product }) {
  const { toast } = useToast();
  const { t } = useI18n();
  const editing = !!product;
  const [form, setForm] = useState({
    name_en: product?.name_en || '',
    name_ar: product?.name_ar || '',
    description_en: product?.description_en || '',
    description_ar: product?.description_ar || '',
    price: product?.price ?? '',
    originalPrice: product?.originalPrice ?? '',
    discounted: !!product?.originalPrice,
    available: product?.available ?? true
  });

  if (!open) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? t('dashboard.builder.product.edit') : t('dashboard.builder.product.add')}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button
            variant="primary"
            leftIcon={<Check className="h-4 w-4" />}
            onClick={() => {
              onClose();
              toast(editing ? t('dashboard.builder.product.savedToast') : t('dashboard.builder.product.addedToast'));
            }}
          >
            {editing ? t('common.save') : t('dashboard.builder.product.add')}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label={`${t('dashboard.builder.product.name')} (EN)`}
            placeholder="Iced Matcha Latte"
            value={form.name_en}
            onChange={(e) => setForm((f) => ({ ...f, name_en: e.target.value }))}
          />
          <Input
            label={`${t('dashboard.builder.product.name')} (AR)`}
            placeholder="آيسد ماتشا لاتيه"
            dir="rtl"
            value={form.name_ar}
            onChange={(e) => setForm((f) => ({ ...f, name_ar: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="label">{t('dashboard.builder.product.description')} (EN)</label>
            <textarea
              className="input min-h-[90px] resize-none"
              placeholder="Short description of the dish"
              value={form.description_en}
              onChange={(e) => setForm((f) => ({ ...f, description_en: e.target.value }))}
            />
          </div>
          <div className="space-y-1.5">
            <label className="label">{t('dashboard.builder.product.description')} (AR)</label>
            <textarea
              className="input min-h-[90px] resize-none"
              placeholder="وصف قصير للطبق"
              dir="rtl"
              value={form.description_ar}
              onChange={(e) => setForm((f) => ({ ...f, description_ar: e.target.value }))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label={t('dashboard.builder.product.price')}
            placeholder="2.20"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
          />
          <div className="space-y-1.5">
            <label className="label">{t('dashboard.builder.product.currency')}</label>
            <select className="input appearance-none bg-white pe-10">
              <option>JOD</option>
              <option>SAR</option>
              <option>AED</option>
              <option>USD</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="label">{t('dashboard.builder.product.availability')}</label>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, available: !f.available }))}
              className={cn(
                'input flex items-center justify-between text-start',
                form.available ? 'text-brand-700' : 'text-ink-500'
              )}
            >
              <span>{form.available ? t('dashboard.builder.available') : t('dashboard.builder.unavailable')}</span>
              <span
                className={cn(
                  'inline-flex h-5 w-9 rounded-full transition p-0.5',
                  form.available ? 'bg-brand-500' : 'bg-ink-200'
                )}
              >
                <span
                  className={cn(
                    'h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
                    form.available ? 'translate-x-4 rtl:-translate-x-4' : 'translate-x-0'
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
              <Tag className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink-900">{t('dashboard.builder.product.discount')}</p>
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, discounted: !f.discounted }))}
                  className={cn(
                    'inline-flex h-5 w-9 rounded-full transition p-0.5',
                    form.discounted ? 'bg-amber-500' : 'bg-ink-200'
                  )}
                  aria-label="Toggle discount"
                >
                  <span
                    className={cn(
                      'h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
                      form.discounted ? 'translate-x-4 rtl:-translate-x-4' : 'translate-x-0'
                    )}
                  />
                </button>
              </div>
              <p className="mt-1 text-xs text-ink-500">{t('dashboard.builder.product.discountHint')}</p>
              {form.discounted && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Input
                    label={t('dashboard.builder.product.originalPrice')}
                    placeholder="2.80"
                    value={form.originalPrice}
                    onChange={(e) => setForm((f) => ({ ...f, originalPrice: e.target.value }))}
                  />
                  <Input
                    label={t('dashboard.builder.product.salePrice')}
                    placeholder="2.20"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border-2 border-dashed border-ink-200 p-6 text-center text-sm text-ink-500">
          {t('dashboard.builder.product.imageHint')}
        </div>
      </div>
    </Modal>
  );
}
