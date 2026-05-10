export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-white/20 bg-secondary/30 text-accent shadow-sm focus:ring-accent focus:ring-offset-surface ' +
                className
            }
        />
    );
}
