import { Link } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Eye,
  Utensils,
  Plus,
  QrCode,
  Users,
  ArrowUpRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { currentUser, stats, menus, recentActivity, analyticsSeries, themeById } from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';

function StatCard({ label, value, delta, icon: Icon, tone = 'brand' }) {
  const toneMap = {
    brand: 'bg-brand-50 text-brand-700 ring-brand-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
    ink: 'bg-ink-100 text-ink-700 ring-ink-200'
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-500">{label}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
            {value}
          </p>
        </div>
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ${toneMap[tone]}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      {delta != null && (
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700 border border-brand-100">
          <TrendingUp className="h-3 w-3" /> {delta}
        </div>
      )}
    </div>
  );
}

function MiniChart({ data }) {
  const w = 240;
  const h = 60;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => [i * step, h - ((v - min) / (max - min)) * (h - 6) - 3]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14">
      <defs>
        <linearGradient id="mini" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill="url(#mini)" />
      <path d={d} fill="none" stroke="#059669" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export default function Overview() {
  const { t, lang } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-ink-500">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
            {t('dashboard.welcome')}, {currentUser.name.split(' ')[0]}.
          </h1>
          <p className="mt-1 text-ink-500">{t('dashboard.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" leftIcon={<QrCode className="h-4 w-4" />}>Generate QR</Button>
          <Button to="/dashboard/menus" variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            {t('dashboard.createMenu')}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t('dashboard.stats.menus')} value={stats.menus} icon={BookOpen} delta="+2 this month" tone="brand" />
        <StatCard label={t('dashboard.stats.branches')} value={stats.branches} icon={Building2} tone="ink" />
        <StatCard label={t('dashboard.stats.views')} value={stats.views.toLocaleString()} icon={Eye} delta="+18.4%" tone="brand" />
        <StatCard label={t('dashboard.stats.dishes')} value={stats.dishes} icon={Utensils} tone="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-ink-900">{t('dashboard.recentMenus')}</h3>
              <p className="text-sm text-ink-500">Your most recently edited menus.</p>
            </div>
            <Link to="/dashboard/menus" className="text-sm font-medium text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
              {t('dashboard.viewAll')} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-ink-100">
            {menus.slice(0, 4).map((m) => {
              const theme = themeById(m.themeId);
              return (
                <Link
                  key={m.id}
                  to={`/dashboard/menus/${m.id}`}
                  className="flex items-center gap-4 py-3.5 group"
                >
                  <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${theme.accentClass}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-ink-900 group-hover:text-brand-700 truncate">{localized(m, 'name', lang)}</p>
                      <Badge variant={m.status === 'published' ? 'success' : m.status === 'draft' ? 'neutral' : 'warn'} dot>
                        {t(`dashboard.menus.status.${m.status}`)}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-500 mt-0.5">{m.productsCount} products • {m.views.toLocaleString()} views</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-300 group-hover:text-ink-700 rtl-flip" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ink-500">This week views</p>
                <p className="mt-1 text-2xl font-semibold text-ink-900">3,204</p>
              </div>
              <Badge variant="success"><TrendingUp className="h-3 w-3" /> +12%</Badge>
            </div>
            <div className="mt-2">
              <MiniChart data={analyticsSeries} />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
              <Sparkles className="h-3.5 w-3.5" /> {t('dashboard.quickActions')}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <QuickAction icon={Plus} label={t('dashboard.addProduct')} />
              <QuickAction icon={QrCode} label={t('dashboard.generateQr')} />
              <QuickAction icon={Users} label={t('dashboard.inviteStaff')} />
              <QuickAction icon={BookOpen} label={t('dashboard.createMenu')} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-ink-900">Activity</h3>
          <div className="mt-4 space-y-3">
            {recentActivity.map((a) => (
              <div key={a.id} className="flex items-center gap-3 py-2">
                <span className="h-2 w-2 rounded-full bg-brand-500" />
                <p className="text-sm text-ink-700 flex-1">{a.text}</p>
                <span className="text-xs text-ink-400">{a.at}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-ink-900 to-ink-800 text-cream-50">
          <div className="text-xs font-medium text-brand-300">{t('dashboard.currentPlan')}</div>
          <p className="mt-1 text-2xl font-semibold">Pro</p>
          <p className="mt-1 text-sm text-ink-100/70">$19/month · Renews Sep 12</p>
          <div className="mt-4 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-3/5 rounded-full bg-brand-400" />
          </div>
          <p className="mt-2 text-xs text-ink-100/60">62 / 100 products</p>
          <div className="mt-5">
            <button className="btn-brand btn-sm w-full justify-center">{t('dashboard.upgrade')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label }) {
  return (
    <button className="flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-start text-sm text-ink-700 hover:border-ink-200 hover:bg-ink-50 transition">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="truncate">{label}</span>
    </button>
  );
}
