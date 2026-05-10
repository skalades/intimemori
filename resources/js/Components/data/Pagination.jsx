import { Link } from '@inertiajs/react';

/**
 * Pagination Component
 * Extracted from repeated pagination patterns.
 */
export default function Pagination({ links = [], className = '' }) {
    if (!links || links.length <= 3) return null;

    return (
        <div className={`flex items-center justify-center gap-1 ${className}`}>
            {links.map((link, i) => {
                if (!link.url) {
                    return (
                        <span
                            key={i}
                            className="px-3 py-1.5 text-xs rounded-lg bg-surface-raised text-textmuted/40 cursor-not-allowed"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                }

                return (
                    <Link
                        key={i}
                        href={link.url}
                        className={`px-3 py-1.5 text-xs rounded-lg transition-all duration-200 ${
                            link.active
                                ? 'bg-accent text-primary-dark font-semibold shadow-glow'
                                : 'bg-surface-raised text-textmuted hover:bg-surface-overlay hover:text-textmain'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
}
