/**
 * Empty State Component
 * Displayed when a list/table has no data.
 */
export default function EmptyState({
    icon,
    title = 'Tidak ada data',
    description,
    action,
    className = '',
}) {
    return (
        <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
            {icon ? (
                <div className="w-12 h-12 text-textmuted/40 mb-4">{icon}</div>
            ) : (
                <div className="w-12 h-12 mb-4 text-textmuted/40">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                </div>
            )}
            <h3 className="text-sm font-medium text-textmain mb-1">{title}</h3>
            {description && <p className="text-xs text-textmuted text-center max-w-sm">{description}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}
