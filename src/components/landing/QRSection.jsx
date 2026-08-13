import Section from '../ui/Section.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { QrCode, ArrowRight, Download, Palette } from 'lucide-react';
import Button from '../ui/Button.jsx';

function FakeQR() {
  const cells = 15;
  const seed = 'YOURBRAND-QR-MENU';
  const bits = Array.from({ length: cells * cells }, (_, i) => (seed.charCodeAt(i % seed.length) + i * 7) % 2 === 0);
  return (
    <div className="relative rounded-2xl bg-white p-4 shadow-soft-lg border border-ink-100">
      <div className="rounded-xl bg-cream-50 p-4">
        <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${cells}, 1fr)` }}>
          {bits.map((on, i) => (
            <div key={i} className={`aspect-square rounded-[2px] ${on ? 'bg-ink-900' : 'bg-transparent'}`} />
          ))}
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="rounded-xl bg-white p-2 shadow-soft border border-ink-100">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <QrCode className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QRSection() {
  const { t } = useI18n();
  return (
    <Section id="qr">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">{t('qr.eyebrow')}</span>
          <h2 className="heading-2 mt-4">{t('qr.title')}</h2>
          <p className="lead mt-4">{t('qr.subtitle')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4 rtl-flip" />} to="/register">
              Try it free
            </Button>
            <Button variant="secondary" size="md" leftIcon={<Download className="h-4 w-4" />} href="#preview">
              See samples
            </Button>
          </div>
          <ul className="mt-8 space-y-3 text-sm text-ink-600">
            {['Branded colors and logo in the middle', 'High-resolution print-ready PNG & PDF', 'One QR per branch or per table'].map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Palette className="mt-0.5 h-4 w-4 text-brand-700" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-sm w-full">
          <FakeQR />
        </div>
      </div>
    </Section>
  );
}
