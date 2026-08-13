import Section from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { TrendingUp, Eye, MousePointerClick } from 'lucide-react';
import { analyticsSeries } from '../../data/mockData.js';

function LineChart() {
  const data = analyticsSeries;
  const w = 480;
  const h = 160;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const step = w / (data.length - 1);
  const points = data.map((v, i) => {
    const x = i * step;
    const y = h - ((v - min) / (max - min)) * (h - 20) - 10;
    return [x, y];
  });
  const d = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${d} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-40" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#areaFill)" />
      <path d={d} fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 4 : 0} fill="#059669" />
      ))}
    </svg>
  );
}

export default function AnalyticsSection() {
  const { t } = useI18n();
  return (
    <Section id="analytics" className="bg-white border-y border-ink-100">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="rounded-2xl border border-ink-100 bg-cream-50 p-6 order-2 lg:order-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-ink-500">Menu views</p>
              <p className="mt-1 text-2xl font-semibold text-ink-900">12,480</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 border border-brand-100">
              <TrendingUp className="h-3 w-3" /> +18.4%
            </span>
          </div>
          <div className="mt-4">
            <LineChart />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <div className="flex items-center gap-2 text-ink-500 text-xs"><Eye className="h-3.5 w-3.5" /> Unique viewers</div>
              <p className="mt-1 text-lg font-semibold text-ink-900">8,214</p>
            </div>
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <div className="flex items-center gap-2 text-ink-500 text-xs"><MousePointerClick className="h-3.5 w-3.5" /> Popular dish</div>
              <p className="mt-1 text-lg font-semibold text-ink-900">Spanish Latte</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="eyebrow">{t('analytics.eyebrow')}</span>
          <h2 className="heading-2 mt-4">{t('analytics.title')}</h2>
          <p className="lead mt-4">{t('analytics.subtitle')}</p>
          <ul className="mt-6 space-y-3 text-sm text-ink-600">
            {['Track menu views by day, week, and month', 'See top and lowest performing dishes', 'Filter by branch, menu, and category'].map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
