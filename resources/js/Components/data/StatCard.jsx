/**
 * StatCard Component
 * Dashboard statistic card with optional icon and trend.
 */
export default function StatCard({
    label,
    value,
    icon,
    trend,
    className = '',
}) {
    return (
        <div className={`glass-card p-5 group hover:shadow-glow transition-all duration-300 ${className}`}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-medium text-textmuted uppercase tracking-wider">
                        {label}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-textmain font-accent">
                        {value}
                    </p>
                    {trend && (
                        <p className={`mt-1 text-xs font-medium ${
                            trend > 0 ? 'text-success' : trend < 0 ? 'text-danger' : 'text-textmuted'
                        }`}>
                            {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {Math.abs(trend)}%
                        </p>
                    )}
                </div>
                {icon && (
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                        <span className="w-5 h-5">{icon}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
