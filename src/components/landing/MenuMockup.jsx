import { Coffee, Croissant, Cookie, IceCream2, Search, QrCode } from 'lucide-react';

export default function MenuMockup() {
  return (
    <div className="relative rounded-2xl border border-ink-100 bg-white shadow-soft-lg overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-ink-100 bg-cream-100/70 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
        <div className="mx-auto flex items-center gap-2 rounded-full bg-white border border-ink-100 px-3 py-1 text-xs text-ink-500 shadow-inner">
          <span className="text-brand-600">yourbrand.app</span>
          <span className="text-ink-300">/</span>
          <span>bloom-coffee/main</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr]">
        {/* sidebar of categories */}
        <aside className="hidden lg:block border-e border-ink-100 bg-cream-100/40 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-400 mb-2 px-2">Categories</div>
          <ul className="space-y-1 text-sm">
            {[
              { name: 'Coffee', icon: Coffee, active: true },
              { name: 'Cold Drinks', icon: IceCream2 },
              { name: 'Bakery', icon: Croissant },
              { name: 'Desserts', icon: Cookie }
            ].map((c) => (
              <li key={c.name}>
                <button
                  className={`w-full flex items-center gap-2 rounded-lg px-3 py-2 transition ${
                    c.active ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-100'
                  }`}
                >
                  <c.icon className="h-4 w-4" />
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-brand-700">Bloom Coffee</p>
              <h3 className="text-2xl font-semibold text-ink-900 mt-0.5">Coffee</h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
                <input className="rounded-lg border border-ink-100 bg-white ps-9 pe-3 py-2 text-sm w-44" placeholder="Search dishes" />
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-ink-100 bg-white px-2.5 py-2 text-xs text-ink-700 hover:bg-ink-50">
                <QrCode className="h-3.5 w-3.5" /> QR
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { name: 'Spanish Latte', price: 18, tone: 'from-amber-100 to-amber-300' },
              { name: 'V60 Pour Over', price: 22, tone: 'from-brand-100 to-brand-300' },
              { name: 'Flat White', price: 16, tone: 'from-amber-50 to-amber-200' },
              { name: 'Cortado', price: 14, tone: 'from-amber-100 to-amber-200' }
            ].map((p) => (
              <div key={p.name} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-3 hover:shadow-soft transition">
                <div className={`h-14 w-14 rounded-lg bg-gradient-to-br ${p.tone}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-900 truncate">{p.name}</p>
                  <p className="text-xs text-ink-500 truncate">Espresso, milk, warm sweetness</p>
                </div>
                <span className="text-sm font-semibold text-ink-900">{p.price} SAR</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
