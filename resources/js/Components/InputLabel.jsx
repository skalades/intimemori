export default function InputLabel({
    value,
    className = '',
    required = false,
    children,
    ...props
}) {
    return (
        <label
            {...props}
            className={`form-label ${className}`}
        >
            {value ? value : children}
            {required && <span className="text-danger ml-0.5">*</span>}
        </label>
    );
}
