import { useI18n } from '../../i18n/I18nProvider.jsx';

const logos = ['Bloom Coffee', 'Café Nero', 'Kaffee Haus', 'Roast&Co', 'Terra Bakery', 'Little Fig'];

export default function SocialProof() {
  const { t } = useI18n();
  return (
    <section className="border-y border-ink-100/60 bg-cream-50/60">
      <div className="container-app py-10 sm:py-12">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-400">
          {t('hero.trustedBy')}
        </p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-x-8 gap-y-6">
          {logos.map((name) => (
            <div key={name} className="flex justify-center">
              <span className="text-sm sm:text-base font-semibold tracking-tight text-ink-400 hover:text-ink-700 transition">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
