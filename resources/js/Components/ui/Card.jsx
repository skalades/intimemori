/**
 * Glass Card Component
 * Consistent glass-morphism card container.
 * 
 * @param {boolean} hover - Enable hover glow effect
 * @param {boolean} padding - Enable default padding (p-6)
 * @param {'md'|'lg'|'xl'} rounded - Border radius size
 */
export default function Card({
    hover = false,
    padding = true,
    className = '',
    children,
    ...props
}) {
    return (
        <div
            className={`${hover ? 'glass-card-hover' : 'glass-card'} ${padding ? 'p-6' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

/**
 * Card Header — optional card title section
 */
Card.Header = function CardHeader({ title, subtitle, actions, className = '' }) {
    return (
        <div className={`flex items-center justify-between mb-5 ${className}`}>
            <div>
                {title && <h3 className="text-base font-semibold text-textmain">{title}</h3>}
                {subtitle && <p className="text-sm text-textmuted mt-0.5">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );
};

/**
 * Card Footer — optional footer section
 */
Card.Footer = function CardFooter({ className = '', children }) {
    return (
        <div className={`border-t border-white/[0.06] pt-4 mt-4 ${className}`}>
            {children}
        </div>
    );
};
