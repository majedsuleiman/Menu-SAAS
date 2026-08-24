import { useState } from 'react';
import { DollarSign, Users, TrendingDown, Wallet, TrendingUp } from 'lucide-react';
import Badge from '../../components/ui/Badge.jsx';
import PageHeader from '../../components/dashboard/PageHeader.jsx';
import StatCard from '../../components/dashboard/StatCard.jsx';
import LineChart from '../../components/dashboard/LineChart.jsx';
import BarList from '../../components/dashboard/BarList.jsx';
import Segmented from '../../components/dashboard/Segmented.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { platformAnalytics } from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';

export default function SystemAnalytics() {
  const { t, lang } = useI18n();
  const [signupsRange, setSignupsRange] = useState('30d');
  const totals = platformAnalytics.totals;
  const deltas = platformAnalytics.deltas;

  const signupsData = platformAnalytics.signupsByDay;
  const signupsTotal = signupsData.reduce((a, p) => a + p.value, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.analytics.title')}
        subtitle={t('admin.analytics.subtitle')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('admin.analytics.kpi.mrr')}
          value={`$${totals.mrr.toLocaleString()}`}
          delta={deltas.mrr}
          icon={DollarSign}
          tone="brand"
        />
        <StatCard
          label={t('admin.analytics.kpi.arr')}
          value={`$${totals.arr.toLocaleString()}`}
          icon={Wallet}
          tone="ink"
        />
        <StatCard
          label={t('admin.analytics.kpi.customers')}
          value={totals.activeCustomers}
          delta={deltas.activeCustomers}
          icon={Users}
          tone="amber"
        />
        <StatCard
          label={t('admin.analytics.kpi.churn')}
          value={`${totals.churnRate}%`}
          delta={deltas.churnRate}
          icon={TrendingDown}
          tone="rose"
        />
      </div>

      {/* MRR over time */}
      <div className="card p-6">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div>
            <p className="text-sm text-ink-500">{t('admin.analytics.mrrOverTime')}</p>
            <div className="mt-1 flex items-baseline gap-3">
              <p className="text-2xl font-semibold text-ink-900 tracking-tight">
                ${totals.mrr.toLocaleString()}
              </p>
              <Badge variant="success" dot>
                <TrendingUp className="h-3 w-3" /> {deltas.mrr}
              </Badge>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <LineChart data={platformAnalytics.mrrByMonth} height={260} />
        </div>
      </div>

      {/* Signups + Churn */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-start justify-between flex-wrap gap-2">
            <div>
              <p className="text-sm text-ink-500">{t('admin.analytics.signupsOverTime')}</p>
              <p className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
                {signupsTotal.toLocaleString()}
              </p>
            </div>
            <Segmented
              value={signupsRange}
              onChange={setSignupsRange}
              options={[
                { value: '30d', label: t('admin.analytics.range.d30') }
              ]}
            />
          </div>
          <div className="mt-5">
            <LineChart data={signupsData} height={220} color="#0369a1" />
          </div>
        </div>

        <div className="card p-6">
          <p className="text-sm text-ink-500">{t('admin.analytics.churnOverTime')}</p>
          <p className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
            {totals.churnRate}%
          </p>
          <div className="mt-5">
            <LineChart data={platformAnalytics.churnByMonth} height={220} color="#e11d48" />
          </div>
        </div>
      </div>

      {/* Revenue by plan & Signups by country */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <p className="text-sm font-semibold text-ink-900">{t('admin.analytics.revenueByPlan')}</p>
          <p className="text-xs text-ink-500 mt-0.5">Where paid MRR comes from.</p>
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

        <div className="card p-6">
          <p className="text-sm font-semibold text-ink-900">{t('admin.analytics.signupsByCountry')}</p>
          <p className="text-xs text-ink-500 mt-0.5">Cumulative platform signups.</p>
          <div className="mt-5">
            <BarList
              color="#d97706"
              data={platformAnalytics.signupsByCountry.map((c) => ({
                id: c.id,
                label: localized({ name_en: c.label_en, name_ar: c.label_ar }, 'name', lang),
                value: c.value
              }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
