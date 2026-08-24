import { useEffect, useRef, useState } from 'react';
import {
  Plus,
  Check,
  Star,
  Archive,
  Pencil,
  MoreHorizontal,
  X
} from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { Input, Select } from '../../components/ui/Input.jsx';
import Modal from '../../components/ui/Modal.jsx';
import PageHeader from '../../components/dashboard/PageHeader.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { plans as seed, currencies } from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';
import { cn } from '../../utils/cn.js';

export default function Plans() {
  const { t, lang } = useI18n();
  const { toast } = useToast();
  const [items, setItems] = useState(seed);
  const [modal, setModal] = useState({ open: false, editing: null });

  const save = (data) => {
    if (modal.editing) {
      setItems((list) => list.map((p) => (p.id === modal.editing.id ? { ...p, ...data } : p)));
      toast('Plan updated');
    } else {
      const id = `pl_${Math.random().toString(36).slice(2, 7)}`;
      setItems((list) => [
        ...list,
        { id, ...data, subscribers: 0, mrr: 0 }
      ]);
      toast('Plan created');
    }
    setModal({ open: false, editing: null });
  };

  const togglePopular = (id) => {
    setItems((list) => list.map((p) => ({ ...p, popular: p.id === id ? !p.popular : (p.id !== id && p.popular ? false : p.popular) })));
  };

  const toggleActive = (id) => {
    setItems((list) => list.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('admin.plans.title')}
        subtitle={t('admin.plans.subtitle')}
        actions={
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setModal({ open: true, editing: null })}
          >
            {t('admin.plans.newPlan')}
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((p) => (
          <div
            key={p.id}
            className={cn(
              'relative card p-6 flex flex-col',
              p.popular && p.active && 'ring-2 ring-brand-500 border-brand-200',
              !p.active && 'opacity-60'
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-ink-400 uppercase tracking-widest">{p.code}</p>
                <h3 className="text-lg font-semibold text-ink-900 mt-0.5">{localized(p, 'name', lang)}</h3>
              </div>
              <PlanMenu
                plan={p}
                onEdit={() => setModal({ open: true, editing: p })}
                onTogglePopular={() => togglePopular(p.id)}
                onToggleActive={() => toggleActive(p.id)}
              />
            </div>

            <div className="mt-2 flex items-center gap-2">
              {p.popular && (
                <Badge variant="success" className="text-[10px]">
                  <Star className="h-2.5 w-2.5" /> {t('admin.plans.popular')}
                </Badge>
              )}
              <Badge variant={p.active ? 'success' : 'neutral'} dot>
                {t(p.active ? 'admin.plans.status.active' : 'admin.plans.status.archived')}
              </Badge>
            </div>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-semibold text-ink-900">
                {p.price === 0 ? (lang === 'ar' ? 'مجاني' : 'Free') : `$${p.price}`}
              </span>
              {p.price > 0 && <span className="text-sm text-ink-500">/{p.interval}</span>}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-cream-50 border border-ink-100 p-3">
                <p className="text-[10px] uppercase tracking-widest text-ink-400">
                  {t('admin.plans.subscribersLabel')}
                </p>
                <p className="text-lg font-semibold text-ink-900">{p.subscribers.toLocaleString()}</p>
              </div>
              <div className="rounded-xl bg-brand-50 border border-brand-100 p-3">
                <p className="text-[10px] uppercase tracking-widest text-brand-700/80">
                  {t('admin.plans.mrrLabel')}
                </p>
                <p className="text-lg font-semibold text-brand-800">
                  ${p.mrr.toLocaleString()}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm flex-1">
              {(lang === 'ar' ? p.features_ar : p.features_en).slice(0, 5).map((f) => (
                <li key={f} className="flex items-start gap-2 text-ink-700">
                  <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <button
                onClick={() => setModal({ open: true, editing: p })}
                className="btn-secondary btn-sm w-full justify-center"
              >
                <Pencil className="h-3.5 w-3.5" /> {t('admin.plans.actions.edit')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <PlanModal
        open={modal.open}
        editing={modal.editing}
        onClose={() => setModal({ open: false, editing: null })}
        onSave={save}
      />
    </div>
  );
}

function PlanMenu({ plan, onEdit, onTogglePopular, onToggleActive }) {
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
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1.5 w-52 rounded-xl border border-ink-100 bg-white shadow-soft-lg p-1 z-20 animate-fade-in">
          <button
            onClick={() => { setOpen(false); onEdit(); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
          >
            <Pencil className="h-3.5 w-3.5 text-ink-500" /> {t('admin.plans.actions.edit')}
          </button>
          <button
            onClick={() => { setOpen(false); onTogglePopular(); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
          >
            <Star className="h-3.5 w-3.5 text-amber-500" />
            {plan.popular ? t('admin.plans.actions.unmarkPopular') : t('admin.plans.actions.markPopular')}
          </button>
          <button
            onClick={() => { setOpen(false); onToggleActive(); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-100"
          >
            <Archive className="h-3.5 w-3.5 text-ink-500" />
            {plan.active ? t('admin.plans.actions.archive') : t('admin.plans.actions.restore')}
          </button>
        </div>
      )}
    </div>
  );
}

function PlanModal({ open, onClose, editing, onSave }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name_en: '', name_ar: '', code: '', price: 0, currency: 'USD', interval: 'month',
    active: true, popular: false,
    features_en: [], features_ar: [],
    limits: { menus: 1, branches: 1, dishes: 30, staff: 1 }
  });
  const [featureDraftEn, setFeatureDraftEn] = useState('');
  const [featureDraftAr, setFeatureDraftAr] = useState('');

  useEffect(() => {
    if (open) {
      setForm(
        editing
          ? { ...editing }
          : {
              name_en: '', name_ar: '', code: '', price: 0, currency: 'USD', interval: 'month',
              active: true, popular: false, features_en: [], features_ar: [],
              limits: { menus: 1, branches: 1, dishes: 30, staff: 1 }
            }
      );
      setFeatureDraftEn('');
      setFeatureDraftAr('');
    }
  }, [open, editing]);

  if (!open) return null;

  const addFeature = (lang) => {
    const draft = lang === 'en' ? featureDraftEn.trim() : featureDraftAr.trim();
    if (!draft) return;
    const key = lang === 'en' ? 'features_en' : 'features_ar';
    setForm((f) => ({ ...f, [key]: [...f[key], draft] }));
    if (lang === 'en') setFeatureDraftEn('');
    else setFeatureDraftAr('');
  };

  const removeFeature = (lang, idx) => {
    const key = lang === 'en' ? 'features_en' : 'features_ar';
    setForm((f) => ({ ...f, [key]: f[key].filter((_, i) => i !== idx) }));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? t('admin.plans.modal.editTitle') : t('admin.plans.modal.addTitle')}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button
            variant="primary"
            disabled={!form.name_en.trim() || !form.code.trim()}
            onClick={() => onSave(form)}
          >
            {t('common.save')}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label={t('admin.plans.modal.nameEn')}
            value={form.name_en}
            onChange={(e) => setForm((f) => ({ ...f, name_en: e.target.value }))}
            placeholder="Starter"
          />
          <Input
            label={t('admin.plans.modal.nameAr')}
            dir="rtl"
            value={form.name_ar}
            onChange={(e) => setForm((f) => ({ ...f, name_ar: e.target.value }))}
            placeholder="المبتدئ"
          />
        </div>

        <Input
          label={t('admin.plans.modal.code')}
          hint={t('admin.plans.modal.codeHint')}
          value={form.code}
          onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toLowerCase().replace(/\s+/g, '') }))}
          placeholder="starter"
          disabled={!!editing}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label={t('admin.plans.modal.price')}
            type="number"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
          />
          <Select
            label={t('admin.plans.modal.currency')}
            value={form.currency}
            onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}
          >
            {currencies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
          <Select
            label={t('admin.plans.modal.interval')}
            value={form.interval}
            onChange={(e) => setForm((f) => ({ ...f, interval: e.target.value }))}
          >
            <option value="month">month</option>
            <option value="year">year</option>
          </Select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleRow
            title={t('admin.plans.modal.active')}
            hint={t('admin.plans.modal.activeHint')}
            value={form.active}
            onChange={(v) => setForm((f) => ({ ...f, active: v }))}
          />
          <ToggleRow
            title={t('admin.plans.modal.popular')}
            hint={t('admin.plans.modal.popularHint')}
            value={form.popular}
            onChange={(v) => setForm((f) => ({ ...f, popular: v }))}
          />
        </div>

        <div>
          <p className="label">{t('admin.plans.modal.limits')}</p>
          <p className="text-xs text-ink-500 mt-0.5">{t('admin.plans.modal.limitHint')}</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-4">
            {['menus', 'branches', 'dishes', 'staff'].map((k) => (
              <Input
                key={k}
                label={t(`admin.plans.modal.limit${k[0].toUpperCase()}${k.slice(1)}`)}
                type="number"
                value={form.limits[k]}
                onChange={(e) => setForm((f) => ({ ...f, limits: { ...f.limits, [k]: Number(e.target.value) } }))}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="label">{t('admin.plans.modal.features')} · EN</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {form.features_en.map((f, i) => (
              <span key={i} className="inline-flex items-center gap-1 rounded-full bg-brand-50 border border-brand-100 text-brand-800 px-2.5 py-1 text-xs">
                {f}
                <button onClick={() => removeFeature('en', i)} className="hover:text-brand-950">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-2">
            <Input
              placeholder={t('admin.plans.modal.featurePlaceholder')}
              value={featureDraftEn}
              onChange={(e) => setFeatureDraftEn(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addFeature('en');
                }
              }}
            />
          </div>
        </div>

        <div>
          <p className="label">{t('admin.plans.modal.features')} · AR</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {form.features_ar.map((f, i) => (
              <span key={i} className="inline-flex items-center gap-1 rounded-full bg-brand-50 border border-brand-100 text-brand-800 px-2.5 py-1 text-xs" dir="rtl">
                {f}
                <button onClick={() => removeFeature('ar', i)} className="hover:text-brand-950">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-2">
            <Input
              dir="rtl"
              placeholder={t('admin.plans.modal.featurePlaceholder')}
              value={featureDraftAr}
              onChange={(e) => setFeatureDraftAr(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addFeature('ar');
                }
              }}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}

function ToggleRow({ title, hint, value, onChange }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-ink-100 p-3">
      <div>
        <p className="text-sm font-medium text-ink-900">{title}</p>
        <p className="text-xs text-ink-500">{hint}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={cn(
          'inline-flex h-5 w-9 rounded-full transition p-0.5 shrink-0',
          value ? 'bg-brand-500' : 'bg-ink-200'
        )}
      >
        <span
          className={cn(
            'h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
            value ? 'translate-x-4 rtl:-translate-x-4' : 'translate-x-0'
          )}
        />
      </button>
    </div>
  );
}
