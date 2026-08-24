import { useMemo, useState, useEffect, useRef } from 'react';
import {
  Search,
  MoreHorizontal,
  RefreshCw,
  XCircle,
  ArrowUpRight
} from 'lucide-react';
import Badge from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import PageHeader from '../../components/dashboard/PageHeader.jsx';
import ConfirmDialog from '../../components/dashboard/ConfirmDialog.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import {
  subscriptions as seed,
  getCustomerById,
  getPlanByCode
} from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';
import { cn } from '../../utils/cn.js';

const statusTone = {
  active: 'success',
  trialing: 'warn',
  past_due: 'warn',
  canceled: 'neutral'
};

export default function Subscriptions() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(seed);
  const [toCancel, setToCancel] = useState(null);

  const counts = useMemo(
    () => ({
      active: items.filter((s) => s.status === 'active').length,
      trialing: items.filter((s) => s.status === 'trialing').length,
      pastDue: items.filter((s) => s.status === 'past_due').length,
      canceled: items.filter((s) => s.status === 'canceled').length
    }),
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((s) => {
      const c = getCustomerById(s.customerId);
      const matchQ = q === '' || c?.name.toLowerCase().includes(q.toLowerCase()) || c?.email.toLowerCase().includes(q.toLowerCase());
      const matchF = filter === 'all' || s.status === filter;
      return matchQ && matchF;
    });
  }, [items, q, filter]);

  const setStatus = (id, status) => {
    setItems((list) => list.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.subscriptions.title')}
        subtitle={t('admin.subscriptions.subtitle')}
      />

      {/* Status tiles */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <StatusTile label={t('admin.subscriptions.totals.active')} value={counts.active} tone="brand" />
        <StatusTile label={t('admin.subscriptions.totals.trialing')} value={counts.trialing} tone="amber" />
        <StatusTile label={t('admin.subscriptions.totals.pastDue')} value={counts.pastDue} tone="rose" />
        <StatusTile label={t('admin.subscriptions.totals.canceled')} value={counts.canceled} tone="ink" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-80">
          <Input
            placeholder={t('admin.subscriptions.searchPlaceholder')}
            leftIcon={<Search className="h-4 w-4" />}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {['all', 'active', 'trialing', 'past_due', 'canceled'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-medium border transition whitespace-nowrap',
                filter === s
                  ? 'bg-ink-900 text-white border-ink-900'
                  : 'bg-white text-ink-600 border-ink-100 hover:border-ink-200'
              )}
            >
              {s === 'all' ? t('admin.customers.filters.all') : t(`admin.subscriptions.status.${s}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="bg-cream-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.customer')}</th>
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.plan')}</th>
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.status')}</th>
                <th className="text-end px-5 py-3">{t('admin.subscriptions.fields.mrr')}</th>
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.cycle')}</th>
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.renews')}</th>
                <th className="text-start px-5 py-3">{t('admin.subscriptions.fields.method')}</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => {
                const c = getCustomerById(s.customerId);
                const plan = getPlanByCode(s.planCode);
                return (
                  <tr key={s.id} className="border-t border-ink-100 hover:bg-cream-50/60">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                          {c?.initials}
                        </span>
                        <div>
                          <p className="font-medium text-ink-900">{c?.name}</p>
                          <p className="text-xs text-ink-500">{c?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-ink-800 font-medium">{localized(plan, 'name', lang)}</td>
                    <td className="px-5 py-3">
                      <Badge variant={statusTone[s.status] || 'neutral'} dot>
                        {t(`admin.subscriptions.status.${s.status}`)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-end font-semibold text-ink-900 tabular-nums">
                      {s.mrr === 0 ? '—' : `$${s.mrr}`}
                    </td>
                    <td className="px-5 py-3 text-ink-700">{t(`admin.subscriptions.cycle.${s.cycle}`)}</td>
                    <td className="px-5 py-3 text-ink-700 whitespace-nowrap">{s.renewsOn}</td>
                    <td className="px-5 py-3 text-ink-700 whitespace-nowrap">{s.method}</td>
                    <td className="px-5 py-3 text-end">
                      <SubMenu
                        sub={s}
                        onRetry={() => {
                          setStatus(s.id, 'active');
                          toast('Payment retried');
                        }}
                        onCancel={() => setToCancel(s)}
                        onReactivate={() => {
                          setStatus(s.id, 'active');
                          toast('Subscription reactivated');
                        }}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="lg:hidden space-y-3">
        {filtered.map((s) => {
          const c = getCustomerById(s.customerId);
          const plan = getPlanByCode(s.planCode);
          return (
            <div key={s.id} className="card p-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                  {c?.initials}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-ink-900 truncate">{c?.name}</p>
                    <Badge variant={statusTone[s.status] || 'neutral'} dot>
                      {t(`admin.subscriptions.status.${s.status}`)}
                    </Badge>
                  </div>
                  <p className="text-xs text-ink-500 truncate">{c?.email}</p>
                </div>
                <p className="text-sm font-semibold text-ink-900 whitespace-nowrap">
                  {s.mrr === 0 ? '—' : `$${s.mrr}`}
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-y-1 text-xs text-ink-600">
                <span>{localized(plan, 'name', lang)} · {t(`admin.subscriptions.cycle.${s.cycle}`)}</span>
                <span className="text-end">↻ {s.renewsOn}</span>
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={!!toCancel}
        onClose={() => setToCancel(null)}
        onConfirm={() => {
          setStatus(toCancel.id, 'canceled');
          toast('Subscription canceled');
        }}
        title={t('admin.subscriptions.confirmCancel.title')}
        body={t('admin.subscriptions.confirmCancel.body')}
        confirmLabel={t('admin.subscriptions.confirmCancel.confirm')}
        tone="danger"
      />
    </div>
  );
}

function StatusTile({ label, value, tone }) {
  const toneCls = {
    brand: 'bg-brand-50 text-brand-700 border-brand-100',
    amber: 'bg-amber-50 text-amber-800 border-amber-100',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
    ink: 'bg-ink-50 text-ink-700 border-ink-100'
  }[tone];
  return (
    <div className={`rounded-2xl border ${toneCls} p-4`}>
      <p className="text-xs font-medium uppercase tracking-widest opacity-80">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function SubMenu({ sub, onRetry, onCancel, onReactivate }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg p-2 text-ink-500 hover:bg-ink-100"
        aria-label="Actions"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1.5 w-52 rounded-xl border border-ink-100 bg-white shadow-soft-lg p-1 z-20 animate-fade-in">
          <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100">
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-500 rtl-flip" /> {t('admin.subscriptions.actions.changePlan')}
          </button>
          {sub.status === 'past_due' && (
            <button
              onClick={() => { setOpen(false); onRetry(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <RefreshCw className="h-3.5 w-3.5 text-brand-600" /> {t('admin.subscriptions.actions.retryPayment')}
            </button>
          )}
          {sub.status === 'canceled' ? (
            <button
              onClick={() => { setOpen(false); onReactivate(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <RefreshCw className="h-3.5 w-3.5 text-brand-600" /> {t('admin.subscriptions.actions.reactivate')}
            </button>
          ) : (
            <button
              onClick={() => { setOpen(false); onCancel(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
            >
              <XCircle className="h-3.5 w-3.5" /> {t('admin.subscriptions.actions.cancel')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
