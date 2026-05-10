/**
 * Form Field Component
 * Wraps label + input + error + hint into a single reusable component.
 */
export default function FormField({
    label,
    error,
    hint,
    required = false,
    className = '',
    children,
}) {
    return (
        <div className={className}>
            {label && (
                <label className="form-label">
                    {label}
                    {required && <span className="text-danger ml-0.5">*</span>}
                </label>
            )}
            {children}
            {error && <p className="form-error">{error}</p>}
            {hint && !error && <p className="form-hint">{hint}</p>}
        </div>
    );
}
