import { AlertTriangle } from 'lucide-react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { useI18n } from '../../i18n/I18nProvider.jsx';

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  body,
  confirmLabel,
  cancelLabel,
  tone = 'danger'
}) {
  const { t } = useI18n();
  const toneCls =
    tone === 'danger'
      ? 'bg-rose-50 text-rose-600 ring-rose-100'
      : 'bg-amber-50 text-amber-700 ring-amber-100';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{cancelLabel || t('common.cancel')}</Button>
          <button
            type="button"
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
            className={`btn btn-md ${
              tone === 'danger'
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'btn-primary'
            }`}
          >
            {confirmLabel || t('common.confirm')}
          </button>
        </>
      }
    >
      <div className="flex items-start gap-3">
        <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${toneCls}`}>
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="text-sm text-ink-600">{body}</p>
      </div>
    </Modal>
  );
}
