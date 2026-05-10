import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2 pe-4 ps-3 ${
                active
                    ? 'border-accent bg-accent/10 text-textmain focus:border-accent focus:bg-accent/20'
                    : 'border-transparent text-textmuted hover:border-accent/50 hover:bg-accent/5 hover:text-textmain focus:border-accent/50 focus:bg-accent/5 focus:text-textmain'
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
