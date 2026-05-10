/**
 * Select Input Component
 * Themed select element consistent with design system.
 */
export default function SelectInput({
    className = '',
    children,
    ...props
}) {
    return (
        <select
            className={`form-select ${className}`}
            {...props}
        >
            {children}
        </select>
    );
}
