import { Link } from 'react-router-dom';
import {
  DollarSign,
  Users,
  CreditCard,
  TrendingDown,
  ArrowUpRight,
  Sparkles,
  Plus,
  Download,
  UserPlus,
  Wallet,
  TrendingUp
} from 'lucide-react';
import { useState } from 'react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import StatCard from '../../components/dashboard/StatCard.jsx';
import LineChart from '../../components/dashboard/LineChart.jsx';
import BarList from '../../components/dashboard/BarList.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import {
  currentUser,
  platformAnalytics,
  customers,
  recentActivity,
  getPlanByCode
} from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';

export default function Overview() {
  const { t, lang } = useI18n();
  const [range] = useState('12m');
  const totals = platformAnalytics.totals;
  const deltas = platformAnalytics.deltas;

  const recentSignups = [...customers]
    .sort((a, b) => (a.signupAt < b.signupAt ? 1 : -1))
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-ink-500">
            {new Date().toLocaleDateString(lang === 'ar' ? 'ar' : undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold text-ink-900 tracking-tight">
            {t('admin.welcome')}, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="mt-1 text-ink-500">{t('admin.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />}>
            {t('admin.overview.exportReport')}
          </Button>
          <Button to="/dashboard/plans" variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            {t('admin.overview.newPlan')}
          </Button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('admin.overview.kpi.mrr')}
          value={`$${totals.mrr.toLocaleString()}`}
          delta={deltas.mrr}
          icon={DollarSign}
          tone="brand"
        />
        <StatCard
          label={t('admin.overview.kpi.activeCustomers')}
          value={totals.activeCustomers}
          delta={deltas.activeCustomers}
          icon={Users}
          tone="ink"
        />
        <StatCard
          label={t('admin.overview.kpi.paidSubscribers')}
          value={totals.paidSubscribers}
          delta={deltas.paidSubscribers}
          icon={CreditCard}
          tone="amber"
        />
        <StatCard
          label={t('admin.overview.kpi.churn')}
          value={`${totals.churnRate}%`}
          delta={deltas.churnRate}
          icon={TrendingDown}
          tone="rose"
        />
      </div>

      {/* MRR chart + Quick actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm text-ink-500">{t('admin.overview.mrrGrowth')}</p>
              <div className="mt-1 flex items-baseline gap-3">
                <p className="text-2xl font-semibold text-ink-900 tracking-tight">
                  ${totals.mrr.toLocaleString()}
                </p>
                <Badge variant="success" dot>
                  <TrendingUp className="h-3 w-3" /> {deltas.mrr}
                </Badge>
              </div>
              <p className="text-xs text-ink-400 mt-0.5">{t('admin.overview.last12Months')}</p>
            </div>
          </div>
          <div className="mt-5">
            <LineChart data={platformAnalytics.mrrByMonth} height={240} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
              <Sparkles className="h-3.5 w-3.5" /> {t('admin.overview.quickActions')}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <QuickAction to="/dashboard/plans" icon={Plus} label={t('admin.overview.newPlan')} />
              <QuickAction to="/dashboard/settings" icon={UserPlus} label={t('admin.overview.addAdmin')} />
              <QuickAction to="/dashboard/subscriptions" icon={Wallet} label={t('admin.overview.openBilling')} />
              <QuickAction to="/dashboard/analytics" icon={Download} label={t('admin.overview.exportReport')} />
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-brand-600 to-brand-800 text-white">
            <p className="text-xs font-medium text-brand-100">ARR</p>
            <p className="mt-1 text-3xl font-semibold">${totals.arr.toLocaleString()}</p>
            <p className="mt-1 text-xs text-brand-100/80">Annualized run rate</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-100/70">Trials</p>
                <p className="font-semibold">{totals.trials}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-100/70">Past due</p>
                <p className="font-semibold">{totals.pastDue}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent signups + Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-ink-900">{t('admin.overview.recentSignups')}</h3>
              <p className="text-sm text-ink-500">New customers on YourBrand.</p>
            </div>
            <Link
              to="/dashboard/customers"
              className="text-sm font-medium text-brand-700 hover:text-brand-800 inline-flex items-center gap-1"
            >
              {t('admin.overview.viewCustomers')} <ArrowUpRight className="h-3.5 w-3.5 rtl-flip" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-ink-100">
            {recentSignups.map((c) => {
              const plan = getPlanByCode(c.planCode);
              return (
                <div key={c.id} className="flex items-center gap-3 py-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                    {c.initials}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-ink-900 truncate">{c.name}</p>
                      <Badge variant={c.status === 'active' ? 'success' : 'neutral'} dot>
                        {t(`admin.customers.status.${c.status}`)}
                      </Badge>
                    </div>
                    <p className="text-xs text-ink-500 truncate">{c.email} · {c.country}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-xs text-ink-400">{localized(plan, 'name', lang)}</p>
                    <p className="text-sm font-semibold text-ink-900">${c.mrr}/mo</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-ink-900">{t('admin.overview.activity')}</h3>
          <div className="mt-4 relative">
            <div className="absolute start-[7px] top-1 bottom-1 w-px bg-ink-100" />
            <div className="space-y-4">
              {recentActivity.map((a) => (
                <div key={a.id} className="relative ps-6">
                  <span className="absolute start-1 top-1 h-3 w-3 rounded-full bg-white border-2 border-brand-500" />
                  <p className="text-sm text-ink-800 leading-snug">{localized(a, 'text', lang)}</p>
                  <p className="text-xs text-ink-400 mt-0.5">{localized(a, 'at', lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Revenue by plan */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-ink-900">{t('admin.overview.revenueByPlan')}</h3>
            <p className="text-sm text-ink-500">Where your MRR comes from.</p>
          </div>
          <Link to="/dashboard/plans" className="text-sm font-medium text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">
            {t('admin.viewAll')} <ArrowUpRight className="h-3.5 w-3.5 rtl-flip" />
          </Link>
        </div>
        <div className="mt-5">
          <BarList
            color="#059669"
            formatValue={(v) => `$${v.toLocaleString()}`}
            data={platformAnalytics.revenueByPlan.map((p) => ({
              id: p.id,
              label: `${localized({ name_en: p.label_en, name_ar: p.label_ar }, 'name', lang)} — ${p.subscribers} ${t('admin.analytics.subscribers')}`,
              value: p.value
            }))}
          />
        </div>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, to }) {
  const content = (
    <>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="truncate">{label}</span>
    </>
  );
  const cls =
    'flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-3 py-2.5 text-start text-sm text-ink-700 hover:border-ink-200 hover:bg-ink-50 transition';
  return to ? (
    <Link to={to} className={cls}>{content}</Link>
  ) : (
    <button className={cls}>{content}</button>
  );
}
