import Section, { SectionHeader } from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { BookOpen, LayoutGrid, Building2, Users, QrCode, BarChart3, Coffee, IceCream2, Croissant, Cookie } from 'lucide-react';

export default function ProductPreview() {
  const { t } = useI18n();

  return (
    <Section id="preview">
      <SectionHeader eyebrow={t('preview.eyebrow')} title={t('preview.title')} subtitle={t('preview.subtitle')} />
      <div className="mt-14 rounded-3xl border border-ink-100 bg-white p-3 sm:p-4 shadow-soft-lg">
        <div className="rounded-2xl bg-cream-50 grid grid-cols-1 lg:grid-cols-[220px_1fr] overflow-hidden border border-ink-100">
          <aside className="hidden lg:block border-e border-ink-100 bg-white p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-400 mb-2 px-2">Workspace</div>
            <ul className="space-y-0.5 text-sm">
              {[
                { icon: LayoutGrid, label: 'Overview' },
                { icon: BookOpen, label: 'Menus', active: true },
                { icon: Building2, label: 'Branches' },
                { icon: Users, label: 'Staff' },
                { icon: QrCode, label: 'QR Codes' },
                { icon: BarChart3, label: 'Analytics' }
              ].map((it) => (
                <li key={it.label}>
                  <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
                    it.active ? 'bg-ink-900 text-white' : 'text-ink-600'
                  }`}>
                    <it.icon className="h-4 w-4" />
                    {it.label}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-semibold text-ink-900">Main Menu</h4>
                <p className="text-sm text-ink-500 mt-0.5">Editing • 24 dishes • Auto-saving</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge-success"><span className="h-1.5 w-1.5 rounded-full bg-brand-500" />Published</span>
                <button className="btn-primary btn-sm">Preview</button>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-4">
              {[Coffee, IceCream2, Croissant, Cookie].map((Icon, i) => (
                <div key={i} className="rounded-xl border border-ink-100 bg-white p-4">
                  <Icon className="h-5 w-5 text-brand-700" />
                  <p className="mt-3 text-sm font-medium text-ink-900">{['Coffee', 'Cold', 'Bakery', 'Desserts'][i]}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{[8, 6, 5, 5][i]} dishes</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-ink-100 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-ink-900">Products</p>
                <button className="text-xs font-medium text-brand-700 hover:text-brand-800">+ Add product</button>
              </div>
              <div className="mt-3 divide-y divide-ink-100">
                {[
                  { name: 'Spanish Latte', price: '18 SAR', tone: 'from-amber-100 to-amber-300' },
                  { name: 'Flat White', price: '16 SAR', tone: 'from-amber-50 to-amber-200' },
                  { name: 'V60 Pour Over', price: '22 SAR', tone: 'from-brand-100 to-brand-300' }
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-3 py-2.5">
                    <div className={`h-9 w-9 rounded-md bg-gradient-to-br ${p.tone}`} />
                    <div className="flex-1 text-sm text-ink-800">{p.name}</div>
                    <div className="text-sm font-medium text-ink-900">{p.price}</div>
                    <span className="badge-success text-[10px]">Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
