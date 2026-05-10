import { Link } from '@inertiajs/react';

/**
 * Universal Button Component
 * 
 * @param {'primary'|'secondary'|'danger'|'ghost'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {string} href - If provided, renders as Inertia Link
 * @param {React.ReactNode} icon - Optional icon element
 */
export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    icon,
    className = '',
    disabled,
    children,
    ...props
}) {
    const variantClasses = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        danger: 'btn-danger',
        ghost: 'btn-ghost',
    };

    const sizeClasses = {
        sm: 'btn-sm',
        md: '',
        lg: 'btn-lg',
    };

    const classes = `${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`.trim();

    if (href && !disabled) {
        return (
            <Link href={href} className={classes} {...props}>
                {icon && <span className="w-4 h-4">{icon}</span>}
                {children}
            </Link>
        );
    }

    return (
        <button className={classes} disabled={disabled} {...props}>
            {icon && <span className="w-4 h-4">{icon}</span>}
            {children}
        </button>
    );
}
