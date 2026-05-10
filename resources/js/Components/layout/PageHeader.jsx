/**
 * Page Header Component
 * Consistent page title + subtitle + breadcrumb + action buttons.
 */
export default function PageHeader({
    title,
    subtitle,
    actions,
    backHref,
    backLabel = 'Kembali',
    className = '',
}) {
    return (
        <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${className}`}>
            <div className="min-w-0">
                {backHref && (
                    <a href={backHref} className="inline-flex items-center gap-1.5 text-sm text-textmuted hover:text-accent transition-colors mb-2 group">
                        <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        {backLabel}
                    </a>
                )}
                <h1 className="text-xl font-semibold text-textmain font-accent tracking-tight">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-sm text-textmuted mt-0.5">{subtitle}</p>
                )}
            </div>
            {actions && (
                <div className="flex items-center gap-2 flex-shrink-0">
                    {actions}
                </div>
            )}
        </div>
    );
}
