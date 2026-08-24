import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import { notifications as initial } from '../../data/mockData.js';
import { localized } from '../../utils/i18nField.js';

const icons = { info: Info, warn: AlertTriangle, success: CheckCircle2 };
const iconTone = {
  info: 'bg-sky-50 text-sky-700 ring-sky-100',
  warn: 'bg-amber-50 text-amber-700 ring-amber-100',
  success: 'bg-brand-50 text-brand-700 ring-brand-100'
};

export default function NotificationsPopover() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initial);
  const ref = useRef(null);
  const unread = items.filter((n) => n.unread).length;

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
        className="relative rounded-lg p-2 text-ink-700 hover:bg-ink-100"
        aria-label={t('admin.notifications')}
        onClick={() => setOpen((v) => !v)}
      >
        <Bell className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute top-1 end-1 h-4 min-w-4 rounded-full bg-brand-500 text-[10px] font-semibold text-white px-1 flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute end-0 top-full mt-2 w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-ink-100 bg-white shadow-soft-lg overflow-hidden z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100">
            <p className="text-sm font-semibold text-ink-900">{t('admin.notifications')}</p>
            <button
              onClick={() => setItems((list) => list.map((n) => ({ ...n, unread: false })))}
              className="text-xs font-medium text-brand-700 hover:text-brand-800"
            >
              {t('admin.markAllRead')}
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <div className="p-8 text-center text-sm text-ink-500">{t('admin.noNotifications')}</div>
            ) : (
              items.map((n) => {
                const Icon = icons[n.type] || Info;
                return (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-cream-50 border-b border-ink-100/60 last:border-0">
                    <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 ${iconTone[n.type] || iconTone.info}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-ink-900 truncate">{localized(n, 'title', lang)}</p>
                        {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0" />}
                      </div>
                      <p className="mt-0.5 text-xs text-ink-500 line-clamp-2">{localized(n, 'body', lang)}</p>
                      <p className="mt-1 text-[10px] text-ink-400">{n.at}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
