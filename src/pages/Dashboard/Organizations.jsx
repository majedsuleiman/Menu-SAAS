import { useMemo, useState, useEffect, useRef } from 'react';
import {
  Search,
  Building2,
  MoreHorizontal,
  ExternalLink,
  ShieldOff,
  ShieldCheck,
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
  organizations as seed,
  getCustomerById,
  getPlanByCode
} from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';
import { cn } from '../../utils/cn.js';

export default function Organizations() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [q, setQ] = useState('');
  const [items, setItems] = useState(seed);
  const [toSuspend, setToSuspend] = useState(null);

  const filtered = useMemo(
    () =>
      items.filter((o) =>
        localized(o, 'name', lang).toLowerCase().includes(q.toLowerCase()) ||
        o.country.toLowerCase().includes(q.toLowerCase())
      ),
    [items, q, lang]
  );

  const setStatus = (id, status) => {
    setItems((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.organizations.title')}
        subtitle={t('admin.organizations.subtitle')}
      />

      <div className="sm:w-80">
        <Input
          placeholder={t('admin.organizations.searchPlaceholder')}
          leftIcon={<Search className="h-4 w-4" />}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Building2} title="No organizations" subtitle="Adjust your search." />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden lg:block card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[900px]">
                <thead>
                  <tr className="bg-cream-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
                    <th className="text-start px-5 py-3">{t('admin.organizations.fields.name')}</th>
                    <th className="text-start px-5 py-3">{t('admin.organizations.fields.owner')}</th>
                    <th className="text-start px-5 py-3">{t('admin.organizations.fields.plan')}</th>
                    <th className="text-end px-5 py-3">{t('admin.organizations.fields.menus')}</th>
                    <th className="text-end px-5 py-3">{t('admin.organizations.fields.branches')}</th>
                    <th className="text-end px-5 py-3">{t('admin.organizations.fields.dishes')}</th>
                    <th className="text-start px-5 py-3">{t('admin.organizations.fields.country')}</th>
                    <th className="text-start px-5 py-3">{t('admin.organizations.fields.status')}</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((o) => {
                    const owner = getCustomerById(o.ownerId);
                    const plan = getPlanByCode(o.planCode);
                    return (
                      <tr key={o.id} className="border-t border-ink-100 hover:bg-cream-50/60">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white text-[10px] font-semibold">
                              {(o.name_en || 'X').slice(0, 2).toUpperCase()}
                            </span>
                            <div>
                              <p className="font-medium text-ink-900">{localized(o, 'name', lang)}</p>
                              <p className="text-xs text-ink-500">/{o.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm text-ink-700">{owner?.name}</td>
                        <td className="px-5 py-3">
                          <span className="inline-flex items-center rounded-full border border-ink-100 bg-cream-50 text-ink-700 px-2 py-0.5 text-xs font-medium">
                            {localized(plan, 'name', lang)}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-end tabular-nums">{o.menus}</td>
                        <td className="px-5 py-3 text-end tabular-nums">{o.branches}</td>
                        <td className="px-5 py-3 text-end tabular-nums">{o.dishes}</td>
                        <td className="px-5 py-3 text-ink-700">{o.country}</td>
                        <td className="px-5 py-3">
                          <Badge variant={o.status === 'active' ? 'success' : 'warn'} dot>
                            {t(`admin.organizations.status.${o.status}`)}
                          </Badge>
                        </td>
                        <td className="px-5 py-3 text-end">
                          <OrgMenu
                            org={o}
                            onSuspend={() => setToSuspend(o)}
                            onReactivate={() => {
                              setStatus(o.id, 'active');
                              toast('Organization reactivated');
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
          <div className="lg:hidden grid gap-3 sm:grid-cols-2">
            {filtered.map((o) => {
              const owner = getCustomerById(o.ownerId);
              const plan = getPlanByCode(o.planCode);
              return (
                <div key={o.id} className="card p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white text-[10px] font-semibold">
                        {(o.name_en || 'X').slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 truncate">{localized(o, 'name', lang)}</p>
                        <p className="text-xs text-ink-500 truncate">{owner?.name} · {o.country}</p>
                      </div>
                    </div>
                    <Badge variant={o.status === 'active' ? 'success' : 'warn'} dot>
                      {t(`admin.organizations.status.${o.status}`)}
                    </Badge>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <MiniStat label={t('admin.organizations.fields.menus')} value={o.menus} />
                    <MiniStat label={t('admin.organizations.fields.branches')} value={o.branches} />
                    <MiniStat label={t('admin.organizations.fields.dishes')} value={o.dishes} />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-ink-100 bg-cream-50 text-ink-700 px-2 py-0.5 text-xs font-medium">
                      {localized(plan, 'name', lang)}
                    </span>
                    <a
                      href={`/menu/${o.slug}/main`}
                      target="_blank"
                      rel="noreferrer"
                      className="ms-auto text-xs font-medium text-brand-700 hover:text-brand-800 inline-flex items-center gap-1"
                    >
                      {t('admin.organizations.actions.openPublic')}
                      <ExternalLink className="h-3 w-3" />
                    </a>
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
          toast('Organization suspended');
        }}
        title={t('admin.customers.confirmSuspend.title')}
        body={t('admin.customers.confirmSuspend.body')}
        confirmLabel={t('admin.customers.confirmSuspend.confirm')}
        tone="warn"
      />
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-ink-500 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function OrgMenu({ org, onSuspend, onReactivate }) {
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
        <div className="absolute end-0 top-full mt-1.5 w-56 rounded-xl border border-ink-100 bg-white shadow-soft-lg p-1 z-20 animate-fade-in">
          <a
            href={`/menu/${org.slug}/main`}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            onClick={() => setOpen(false)}
          >
            <ExternalLink className="h-3.5 w-3.5 text-ink-500" /> {t('admin.organizations.actions.openPublic')}
          </a>
          {org.status === 'active' ? (
            <button
              onClick={() => { setOpen(false); onSuspend(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
            >
              <ShieldOff className="h-3.5 w-3.5" /> {t('admin.organizations.actions.suspend')}
            </button>
          ) : (
            <button
              onClick={() => { setOpen(false); onReactivate(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-brand-600" /> {t('admin.organizations.actions.reactivate')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
