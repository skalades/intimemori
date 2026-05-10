/**
 * Status Badge Component
 * Consistent status indicators across the application.
 * 
 * @param {'success'|'warning'|'danger'|'info'|'accent'|'neutral'} variant
 * @param {boolean} dot - Show status dot indicator
 */

const STATUS_PRESETS = {
    // Client statuses
    active: { variant: 'success', label: 'Aktif' },
    prospect: { variant: 'warning', label: 'Prospek' },
    completed: { variant: 'neutral', label: 'Selesai' },
    
    // Booking statuses
    pending: { variant: 'warning', label: 'Pending' },
    confirmed: { variant: 'info', label: 'Terkonfirmasi' },
    on_progress: { variant: 'accent', label: 'On Progress' },
    cancelled: { variant: 'danger', label: 'Dibatalkan' },
    
    // Invoice statuses
    paid: { variant: 'success', label: 'Lunas' },
    partial: { variant: 'warning', label: 'Sebagian' },
    unpaid: { variant: 'danger', label: 'Belum Bayar' },
    overdue: { variant: 'danger', label: 'Overdue' },
};

export default function Badge({
    variant = 'neutral',
    status,
    dot = false,
    children,
    className = '',
}) {
    // If status preset is used
    const preset = status ? STATUS_PRESETS[status] : null;
    const resolvedVariant = preset?.variant || variant;
    const label = children || preset?.label || status;

    const variantClasses = {
        success: 'badge-success',
        warning: 'badge-warning',
        danger: 'badge-danger',
        info: 'badge-info',
        accent: 'badge-accent',
        neutral: 'badge-neutral',
    };

    const dotColors = {
        success: 'bg-success',
        warning: 'bg-warning',
        danger: 'bg-danger',
        info: 'bg-info',
        accent: 'bg-accent',
        neutral: 'bg-textmuted',
    };

    return (
        <span className={`${variantClasses[resolvedVariant]} ${className}`}>
            {dot && (
                <span className={`w-1.5 h-1.5 rounded-full ${dotColors[resolvedVariant]}`} />
            )}
            {label}
        </span>
    );
}
