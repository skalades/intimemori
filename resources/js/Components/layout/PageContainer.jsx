/**
 * Page Container Component
 * Consistent page wrapper with max-width and animation.
 */
export default function PageContainer({ size = 'default', className = '', children }) {
    const sizes = {
        narrow: 'max-w-3xl',
        default: 'max-w-7xl',
        wide: 'max-w-[90rem]',
        full: 'max-w-full',
    };

    return (
        <div className={`mx-auto ${sizes[size]} space-y-6 animate-fade-in ${className}`}>
            {children}
        </div>
    );
}
