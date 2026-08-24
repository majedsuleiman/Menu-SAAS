import { useMemo, useState, useEffect, useRef } from 'react';
import {
  Search,
  MoreHorizontal,
  UserX,
  UserCheck,
  Trash2,
  Users,
  ExternalLink,
  Eye
} from 'lucide-react';
import Badge from '../../components/ui/Badge.jsx';
import { Input } from '../../components/ui/Input.jsx';
import PageHeader from '../../components/dashboard/PageHeader.jsx';
import EmptyState from '../../components/dashboard/EmptyState.jsx';
import ConfirmDialog from '../../components/dashboard/ConfirmDialog.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import {
  customers as seed,
  getPlanByCode,
  getOrganizationByOwnerId
} from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';
import { cn } from '../../utils/cn.js';

export default function Customers() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(seed);
  const [toSuspend, setToSuspend] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const filtered = useMemo(() => {
    return items.filter((c) => {
      const matchQ =
        c.name.toLowerCase().includes(q.toLowerCase()) ||
        c.email.toLowerCase().includes(q.toLowerCase()) ||
        c.country.toLowerCase().includes(q.toLowerCase());
      const matchF = filter === 'all' || c.status === filter;
      return matchQ && matchF;
    });
  }, [items, q, filter]);

  const setStatus = (id, status) => {
    setItems((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.customers.title')}
        subtitle={t('admin.customers.subtitle')}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-80">
          <Input
            placeholder={t('admin.customers.searchPlaceholder')}
            leftIcon={<Search className="h-4 w-4" />}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {['all', 'active', 'suspended'].map((s) => (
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
              {t(`admin.customers.filters.${s}`)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title={t('admin.customers.empty.title')}
          subtitle={t('admin.customers.empty.subtitle')}
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden lg:block card overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-cream-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
                  <th className="text-start px-5 py-3">{t('admin.customers.fields.name')}</th>
                  <th className="text-start px-5 py-3">{t('admin.customers.fields.country')}</th>
                  <th className="text-start px-5 py-3">{t('admin.customers.fields.plan')}</th>
                  <th className="text-end px-5 py-3">{t('admin.customers.fields.mrr')}</th>
                  <th className="text-start px-5 py-3">{t('admin.customers.fields.signup')}</th>
                  <th className="text-start px-5 py-3">{t('admin.customers.fields.status')}</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const plan = getPlanByCode(c.planCode);
                  const org = getOrganizationByOwnerId(c.id);
                  return (
                    <tr key={c.id} className="border-t border-ink-100 hover:bg-cream-50/60">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                            {c.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-ink-900 truncate">{c.name}</p>
                            <p className="text-xs text-ink-500 truncate">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-ink-700">{c.country}</td>
                      <td className="px-5 py-3">
                        <PlanPill plan={plan} />
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-ink-900 text-end tabular-nums">
                        {c.mrr === 0 ? '—' : `$${c.mrr}`}
                      </td>
                      <td className="px-5 py-3 text-sm text-ink-500 whitespace-nowrap">{c.signupAt}</td>
                      <td className="px-5 py-3">
                        <Badge variant={c.status === 'active' ? 'success' : 'warn'} dot>
                          {t(`admin.customers.status.${c.status}`)}
                        </Badge>
                      </td>
                      <td className="px-5 py-3 text-end">
                        <RowMenu
                          customer={c}
                          org={org}
                          onSuspend={() => setToSuspend(c)}
                          onReactivate={() => {
                            setStatus(c.id, 'active');
                            toast('Customer reactivated');
                          }}
                          onDelete={() => setToDelete(c)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="lg:hidden space-y-3">
            {filtered.map((c) => {
              const plan = getPlanByCode(c.planCode);
              return (
                <div key={c.id} className="card p-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                      {c.initials}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-ink-900 truncate">{c.name}</p>
                        <Badge variant={c.status === 'active' ? 'success' : 'warn'} dot>
                          {t(`admin.customers.status.${c.status}`)}
                        </Badge>
                      </div>
                      <p className="text-xs text-ink-500 truncate">{c.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <PlanPill plan={plan} />
                      <span className="text-ink-500">· {c.country}</span>
                    </div>
                    <span className="font-semibold text-ink-900 text-sm">
                      {c.mrr === 0 ? '—' : `$${c.mrr}/mo`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <ConfirmDialog
        open={!!toSuspend}
        onClose={() => setToSuspend(null)}
        onConfirm={() => {
          setStatus(toSuspend.id, 'suspended');
          toast('Customer suspended');
        }}
        title={t('admin.customers.confirmSuspend.title')}
        body={t('admin.customers.confirmSuspend.body')}
        confirmLabel={t('admin.customers.confirmSuspend.confirm')}
        tone="warn"
      />
      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          setItems((list) => list.filter((x) => x.id !== toDelete.id));
          toast('Customer deleted');
        }}
        title={t('admin.customers.confirmDelete.title')}
        body={t('admin.customers.confirmDelete.body')}
        confirmLabel={t('admin.customers.confirmDelete.confirm')}
        tone="danger"
      />
    </div>
  );
}

function PlanPill({ plan }) {
  const { lang } = useI18n();
  if (!plan) return null;
  const tone =
    plan.code === 'business'
      ? 'bg-ink-900 text-cream-50 border-ink-900'
      : plan.code === 'pro'
      ? 'bg-brand-50 text-brand-700 border-brand-100'
      : plan.code === 'starter'
      ? 'bg-amber-50 text-amber-800 border-amber-100'
      : 'bg-ink-50 text-ink-700 border-ink-100';
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${tone}`}>
      {localized(plan, 'name', lang)}
    </span>
  );
}

function RowMenu({ customer, org, onSuspend, onReactivate, onDelete }) {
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
          {org && (
            <a
              href={`/menu/${org.slug}/main`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
              onClick={() => setOpen(false)}
            >
              <ExternalLink className="h-3.5 w-3.5 text-ink-500" /> {t('admin.organizations.actions.openPublic')}
            </a>
          )}
          {customer.status === 'active' ? (
            <button
              onClick={() => { setOpen(false); onSuspend(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <UserX className="h-3.5 w-3.5 text-ink-500" /> {t('admin.customers.actions.suspend')}
            </button>
          ) : (
            <button
              onClick={() => { setOpen(false); onReactivate(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <UserCheck className="h-3.5 w-3.5 text-brand-600" /> {t('admin.customers.actions.reactivate')}
            </button>
          )}
          <button
            onClick={() => { setOpen(false); onDelete(); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> {t('admin.customers.actions.delete')}
          </button>
        </div>
      )}
    </div>
  );
}
