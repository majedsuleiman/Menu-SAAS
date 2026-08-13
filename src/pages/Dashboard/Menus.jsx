import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, QrCode, Pencil, Tag } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { menus, business, themeById, getDiscountedProducts } from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000;
  if (d < 1) return 'today';
  if (d < 2) return 'yesterday';
  return `${Math.round(d)} days ago`;
}

export default function Menus() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState('');
  const filtered = menus.filter((m) =>
    localized(m, 'name', lang).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">{t('dashboard.menus.title')}</h1>
          <p className="mt-1 text-ink-500">{t('dashboard.menus.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-56">
            <Input
              placeholder="Search menus"
              leftIcon={<Search className="h-4 w-4" />}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            {t('dashboard.menus.create')}
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="text-lg font-semibold text-ink-900">{t('dashboard.menus.empty.title')}</p>
          <p className="mt-1 text-ink-500">{t('dashboard.menus.empty.subtitle')}</p>
          <div className="mt-6 flex justify-center">
            <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
              {t('dashboard.menus.empty.cta')}
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => {
            const theme = themeById(m.themeId);
            const discountCount = getDiscountedProducts(m.id).length;
            return (
              <div key={m.id} className="card card-hover overflow-hidden group">
                <div className={`relative h-32 bg-gradient-to-br ${theme.accentClass}`}>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
                  <div className="absolute top-3 end-3 flex items-center gap-2">
                    {discountCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2 py-1 text-[10px] font-semibold text-amber-700 border border-amber-100">
                        <Tag className="h-3 w-3" /> {discountCount} {t('dashboard.menus.cardLabels.deals')}
                      </span>
                    )}
                    <Badge
                      variant={m.status === 'published' ? 'success' : m.status === 'draft' ? 'neutral' : 'warn'}
                      dot
                      className="bg-white/85 backdrop-blur"
                    >
                      {t(`dashboard.menus.status.${m.status}`)}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 start-4 text-cream-50">
                    <p className="text-xs opacity-80">{localized(business, 'name', lang)}</p>
                    <p className="text-lg font-semibold">{localized(m, 'name', lang)}</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xs text-ink-500">{t('dashboard.menus.cardLabels.products')}</p>
                      <p className="text-sm font-semibold text-ink-900">{m.productsCount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">{t('dashboard.menus.cardLabels.views')}</p>
                      <p className="text-sm font-semibold text-ink-900">{m.views.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">{t('dashboard.menus.cardLabels.updated')}</p>
                      <p className="text-sm font-semibold text-ink-900">{timeAgo(m.updatedAt)}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <Link
                      to={`/dashboard/menus/${m.id}`}
                      className="btn-primary btn-sm flex-1 justify-center"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      {t('dashboard.menus.cardLabels.edit')}
                    </Link>
                    <Link
                      to={`/menu/${business.slug}/${m.slug}`}
                      target="_blank"
                      className="btn-secondary btn-sm justify-center"
                      aria-label="Preview"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Link>
                    <button className="btn-secondary btn-sm justify-center" aria-label="QR">
                      <QrCode className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
