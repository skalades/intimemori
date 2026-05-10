import Modal from '@/Components/Modal';
import Button from '@/Components/ui/Button';

/**
 * Confirm Dialog Component
 * Reusable delete/action confirmation dialog.
 */
export default function ConfirmDialog({
    show = false,
    title = 'Konfirmasi',
    message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
    confirmLabel = 'Ya, Lanjutkan',
    cancelLabel = 'Batal',
    variant = 'danger',
    processing = false,
    onConfirm,
    onCancel,
}) {
    return (
        <Modal show={show} onClose={onCancel} maxWidth="md">
            <div className="p-6">
                <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        variant === 'danger' ? 'bg-danger-muted' : 'bg-warning-muted'
                    }`}>
                        <svg className={`w-5 h-5 ${variant === 'danger' ? 'text-danger' : 'text-warning'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-textmain">{title}</h3>
                        <p className="mt-1 text-sm text-textmuted">{message}</p>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <Button variant="secondary" onClick={onCancel} disabled={processing}>
                        {cancelLabel}
                    </Button>
                    <Button variant={variant} onClick={onConfirm} disabled={processing}>
                        {processing ? 'Memproses...' : confirmLabel}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
