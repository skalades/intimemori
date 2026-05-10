/**
 * TextArea Component
 * Themed textarea element consistent with design system.
 */
export default function TextArea({
    className = '',
    rows = 4,
    ...props
}) {
    return (
        <textarea
            className={`form-textarea ${className}`}
            rows={rows}
            {...props}
        />
    );
}
