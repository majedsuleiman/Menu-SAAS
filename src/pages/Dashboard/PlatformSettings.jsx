import { useEffect, useState } from 'react';
import {
  Settings as SettingsIcon,
  Paintbrush,
  CreditCard,
  Mail,
  ShieldCheck,
  Users,
  Webhook,
  Save,
  Upload,
  Copy,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  UserPlus
} from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { Input, Select } from '../../components/ui/Input.jsx';
import Modal from '../../components/ui/Modal.jsx';
import PageHeader from '../../components/dashboard/PageHeader.jsx';
import ConfirmDialog from '../../components/dashboard/ConfirmDialog.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { platform, currencies, admins as seedAdmins, currentUser } from '../../data/mockData.js';
import { cn } from '../../utils/cn.js';

const sectionsMeta = [
  { id: 'general', icon: SettingsIcon },
  { id: 'branding', icon: Paintbrush },
  { id: 'billing', icon: CreditCard },
  { id: 'emails', icon: Mail },
  { id: 'security', icon: ShieldCheck },
  { id: 'team', icon: Users },
  { id: 'api', icon: Webhook }
];

export default function PlatformSettings() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [section, setSection] = useState('general');
  const onSave = () => toast(t('admin.settings.savedToast'));

  return (
    <div className="space-y-6">
      <PageHeader title={t('admin.settings.title')} subtitle={t('admin.settings.subtitle')} />

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="card p-2 h-fit sticky top-24 hidden lg:block">
          <nav className="space-y-0.5">
            {sectionsMeta.map((s) => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                  section === s.id
                    ? 'bg-ink-900 text-white shadow-soft'
                    : 'text-ink-600 hover:bg-ink-100'
                )}
              >
                <s.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{t(`admin.settings.sections.${s.id}`)}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-4">
          {/* Mobile tab bar */}
          <div className="lg:hidden overflow-x-auto scrollbar-none">
            <div className="inline-flex gap-1 bg-white border border-ink-100 rounded-xl p-1">
              {sectionsMeta.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap',
                    section === s.id ? 'bg-ink-900 text-white' : 'text-ink-600'
                  )}
                >
                  {t(`admin.settings.sections.${s.id}`)}
                </button>
              ))}
            </div>
          </div>

          {section === 'general' && <GeneralSection onSave={onSave} />}
          {section === 'branding' && <BrandingSection onSave={onSave} />}
          {section === 'billing' && <BillingSection onSave={onSave} />}
          {section === 'emails' && <EmailsSection onSave={onSave} />}
          {section === 'security' && <SecuritySection onSave={onSave} />}
          {section === 'team' && <TeamSection />}
          {section === 'api' && <ApiSection onSave={onSave} />}
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
      <div className="mt-5 space-y-4">{children}</div>
    </div>
  );
}

function SaveRow({ onSave, label }) {
  return (
    <div className="flex justify-end pt-2">
      <Button variant="primary" leftIcon={<Save className="h-4 w-4" />} onClick={onSave}>
        {label}
      </Button>
    </div>
  );
}

function ToggleRow({ title, hint, value, onChange }) {
  return (
    <div className="flex items-start justify-between gap-3 border-t border-ink-100 first:border-0 py-3">
      <div>
        <p className="text-sm font-medium text-ink-900">{title}</p>
        <p className="text-xs text-ink-500">{hint}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={cn(
          'inline-flex h-6 w-11 rounded-full transition p-0.5 shrink-0',
          value ? 'bg-brand-500' : 'bg-ink-200'
        )}
      >
        <span
          className={cn(
            'h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
            value ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
          )}
        />
      </button>
    </div>
  );
}

// ---------------- General ----------------
function GeneralSection({ onSave }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: platform.name,
    supportEmail: platform.supportEmail,
    timezone: platform.timezone,
    maintenance: false
  });
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.general.title')}>
        <Input
          label={t('admin.settings.general.platformName')}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <Input
          label={t('admin.settings.general.supportEmail')}
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.supportEmail}
          onChange={(e) => setForm((f) => ({ ...f, supportEmail: e.target.value }))}
        />
        <Select
          label={t('admin.settings.general.timezone')}
          value={form.timezone}
          onChange={(e) => setForm((f) => ({ ...f, timezone: e.target.value }))}
        >
          {['Asia/Riyadh', 'Asia/Amman', 'Asia/Dubai', 'Africa/Cairo', 'Europe/London', 'UTC'].map((tz) => (
            <option key={tz} value={tz}>{tz}</option>
          ))}
        </Select>
        <div>
          <ToggleRow
            title={t('admin.settings.general.maintenance')}
            hint={t('admin.settings.general.maintenanceHint')}
            value={form.maintenance}
            onChange={(v) => setForm((f) => ({ ...f, maintenance: v }))}
          />
        </div>
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}

// ---------------- Branding ----------------
function BrandingSection({ onSave }) {
  const { t } = useI18n();
  const [color, setColor] = useState('#10b981');
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.branding.title')}>
        <div className="flex items-center gap-4">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-ink-900 text-cream-50 text-lg font-semibold">
            {platform.logoInitials}
          </span>
          <div className="flex-1">
            <p className="text-sm font-medium text-ink-800">{t('admin.settings.branding.logo')}</p>
            <p className="text-xs text-ink-500">{t('admin.settings.branding.logoHint')}</p>
            <button className="mt-2 btn-secondary btn-sm">
              <Upload className="h-3.5 w-3.5" /> Upload
            </button>
          </div>
        </div>
        <div>
          <p className="label">{t('admin.settings.branding.primaryColor')}</p>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-12 w-12 rounded-xl border-2 border-white shadow-soft cursor-pointer"
            />
            <code className="text-sm font-mono text-ink-700">{color.toUpperCase()}</code>
          </div>
        </div>
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}

// ---------------- Billing ----------------
function BillingSection({ onSave }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    currency: 'USD',
    tax: 15,
    gateway: 'Stripe',
    publishable: 'pk_live_******************1a2b3c',
    secret: 'sk_live_******************9x8y7z'
  });
  const [reveal, setReveal] = useState(false);
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.billing.title')}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label={t('admin.settings.billing.defaultCurrency')}
            value={form.currency}
            onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}
          >
            {currencies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
          <Input
            label={t('admin.settings.billing.taxRate')}
            type="number"
            value={form.tax}
            onChange={(e) => setForm((f) => ({ ...f, tax: Number(e.target.value) }))}
          />
        </div>
        <Select
          label={t('admin.settings.billing.gateway')}
          value={form.gateway}
          onChange={(e) => setForm((f) => ({ ...f, gateway: e.target.value }))}
        >
          <option value="Stripe">Stripe</option>
          <option value="Moyasar">Moyasar</option>
          <option value="Tap">Tap</option>
          <option value="HyperPay">HyperPay</option>
        </Select>
        <Input
          label={t('admin.settings.billing.gatewayKey')}
          value={form.publishable}
          onChange={(e) => setForm((f) => ({ ...f, publishable: e.target.value }))}
        />
        <div>
          <label className="label">{t('admin.settings.billing.gatewaySecret')}</label>
          <div className="mt-1.5 flex items-stretch gap-2">
            <input
              type={reveal ? 'text' : 'password'}
              className="input flex-1 font-mono text-sm"
              value={form.secret}
              onChange={(e) => setForm((f) => ({ ...f, secret: e.target.value }))}
            />
            <button
              onClick={() => setReveal((v) => !v)}
              className="btn-secondary btn-sm"
              type="button"
              aria-label="Toggle visibility"
            >
              {reveal ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-ink-500">{t('admin.settings.billing.secretHint')}</p>
        </div>
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}

// ---------------- Emails ----------------
function EmailsSection({ onSave }) {
  const { t } = useI18n();
  const [form, setForm] = useState({
    fromName: 'YourBrand',
    fromEmail: platform.fromEmail,
    replyTo: platform.supportEmail
  });
  const templates = [
    { id: 'welcome', label: t('admin.settings.emails.template.welcome') },
    { id: 'receipt', label: t('admin.settings.emails.template.receipt') },
    { id: 'pastDue', label: t('admin.settings.emails.template.pastDue') },
    { id: 'canceled', label: t('admin.settings.emails.template.canceled') }
  ];
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.emails.title')}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label={t('admin.settings.emails.fromName')}
            value={form.fromName}
            onChange={(e) => setForm((f) => ({ ...f, fromName: e.target.value }))}
          />
          <Input
            label={t('admin.settings.emails.fromEmail')}
            leftIcon={<Mail className="h-4 w-4" />}
            value={form.fromEmail}
            onChange={(e) => setForm((f) => ({ ...f, fromEmail: e.target.value }))}
          />
        </div>
        <Input
          label={t('admin.settings.emails.replyTo')}
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.replyTo}
          onChange={(e) => setForm((f) => ({ ...f, replyTo: e.target.value }))}
        />
        <div>
          <p className="label">{t('admin.settings.emails.templates')}</p>
          <div className="mt-2 divide-y divide-ink-100 border border-ink-100 rounded-xl overflow-hidden">
            {templates.map((tpl) => (
              <div key={tpl.id} className="flex items-center justify-between px-4 py-3 bg-white">
                <p className="text-sm font-medium text-ink-800">{tpl.label}</p>
                <button className="text-xs font-medium text-brand-700 hover:text-brand-800">Edit</button>
              </div>
            ))}
          </div>
        </div>
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}

// ---------------- Security ----------------
function SecuritySection({ onSave }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ require2fa: true, session: 12, ips: '' });
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.security.title')}>
        <div>
          <ToggleRow
            title={t('admin.settings.security.require2fa')}
            hint={t('admin.settings.security.require2faHint')}
            value={form.require2fa}
            onChange={(v) => setForm((f) => ({ ...f, require2fa: v }))}
          />
        </div>
        <Input
          label={t('admin.settings.security.sessionLength')}
          type="number"
          value={form.session}
          onChange={(e) => setForm((f) => ({ ...f, session: Number(e.target.value) }))}
        />
        <Input
          label={t('admin.settings.security.ipAllowlist')}
          hint={t('admin.settings.security.ipHint')}
          value={form.ips}
          onChange={(e) => setForm((f) => ({ ...f, ips: e.target.value }))}
          placeholder="192.168.0.1, 10.0.0.5"
        />
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}

// ---------------- Team ----------------
function TeamSection() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [admins, setAdmins] = useState(seedAdmins);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [toRemove, setToRemove] = useState(null);

  const invite = (data) => {
    const id = `u_admin_${Math.random().toString(36).slice(2, 6)}`;
    setAdmins((list) => [
      ...list,
      {
        id,
        name: data.name,
        email: data.email,
        role: data.role,
        initials: data.name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase(),
        lastActive: 'pending'
      }
    ]);
    setInviteOpen(false);
    toast(t('admin.settings.team.modal.addedToast'));
  };

  return (
    <div className="space-y-4">
      <div className="card p-6">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-lg font-semibold text-ink-900">{t('admin.settings.team.title')}</h3>
            <p className="text-sm text-ink-500">{t('admin.settings.team.subtitle')}</p>
          </div>
          <Button
            variant="primary"
            leftIcon={<UserPlus className="h-4 w-4" />}
            onClick={() => setInviteOpen(true)}
          >
            {t('admin.settings.team.addAdmin')}
          </Button>
        </div>

        <div className="mt-5 overflow-x-auto -mx-6">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-cream-50 text-xs font-semibold uppercase tracking-wider text-ink-500">
                <th className="text-start px-6 py-3">{t('admin.settings.team.fields.name')}</th>
                <th className="text-start px-6 py-3">{t('admin.settings.team.fields.role')}</th>
                <th className="text-start px-6 py-3">{t('admin.settings.team.fields.lastActive')}</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => (
                <tr key={a.id} className="border-t border-ink-100">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-800 text-xs font-semibold">
                        {a.initials}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-ink-900">{a.name}</p>
                        <p className="text-xs text-ink-500">{a.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <Badge
                      variant={a.role === 'Super Admin' ? 'success' : a.role === 'Admin' ? 'warn' : 'neutral'}
                      dot
                    >
                      {a.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-3 text-sm text-ink-500">{a.lastActive}</td>
                  <td className="px-6 py-3 text-end">
                    {a.id !== currentUser.id && (
                      <button
                        onClick={() => setToRemove(a)}
                        className="rounded-lg p-2 text-ink-500 hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdminInviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} onInvite={invite} />

      <ConfirmDialog
        open={!!toRemove}
        onClose={() => setToRemove(null)}
        onConfirm={() => {
          setAdmins((list) => list.filter((x) => x.id !== toRemove.id));
          toast('Admin removed');
        }}
        title={t('admin.settings.team.confirmRemove.title')}
        body={t('admin.settings.team.confirmRemove.body')}
        confirmLabel={t('admin.settings.team.confirmRemove.confirm')}
        tone="danger"
      />
    </div>
  );
}

function AdminInviteModal({ open, onClose, onInvite }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', role: 'Admin' });
  useEffect(() => {
    if (open) setForm({ name: '', email: '', role: 'Admin' });
  }, [open]);
  if (!open) return null;
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t('admin.settings.team.modal.title')}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button
            variant="primary"
            disabled={!form.name.trim() || !form.email.includes('@')}
            onClick={() => onInvite(form)}
          >
            {t('admin.settings.team.modal.send')}
          </Button>
        </>
      }
    >
      <p className="text-sm text-ink-500">{t('admin.settings.team.modal.subtitle')}</p>
      <div className="mt-4 space-y-4">
        <Input
          label={t('admin.settings.team.modal.name')}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Anas Farah"
        />
        <Input
          label={t('admin.settings.team.modal.email')}
          leftIcon={<Mail className="h-4 w-4" />}
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="anas@yourbrand.co"
        />
        <Select
          label={t('admin.settings.team.modal.role')}
          value={form.role}
          onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
        >
          <option value="Super Admin">{t('admin.settings.team.roles.superAdmin')}</option>
          <option value="Admin">{t('admin.settings.team.roles.admin')}</option>
          <option value="Support">{t('admin.settings.team.roles.support')}</option>
        </Select>
      </div>
    </Modal>
  );
}

// ---------------- API & Webhooks ----------------
function ApiSection({ onSave }) {
  const { t } = useI18n();
  const { toast } = useToast();
  const [webhook, setWebhook] = useState('https://api.yourbrand.co/webhooks/billing');
  const [apiKey] = useState('yb_live_ab12cd34ef56gh78ij90kl12mn34op56');
  const [reveal, setReveal] = useState(false);
  return (
    <div className="space-y-4">
      <Card title={t('admin.settings.api.title')}>
        <div>
          <label className="label">{t('admin.settings.api.apiKey')}</label>
          <div className="mt-1.5 flex items-stretch gap-2">
            <input
              type={reveal ? 'text' : 'password'}
              className="input flex-1 font-mono text-sm"
              value={apiKey}
              readOnly
            />
            <button
              onClick={() => setReveal((v) => !v)}
              type="button"
              className="btn-secondary btn-sm"
              aria-label="Toggle visibility"
            >
              {reveal ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={() => {
                if (navigator.clipboard) navigator.clipboard.writeText(apiKey);
                toast('API key copied');
              }}
              className="btn-secondary btn-sm"
              aria-label="Copy"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <Input
          label={t('admin.settings.api.webhookUrl')}
          hint={t('admin.settings.api.webhookHint')}
          value={webhook}
          onChange={(e) => setWebhook(e.target.value)}
        />
      </Card>
      <SaveRow onSave={onSave} label={t('admin.settings.saveChanges')} />
    </div>
  );
}
