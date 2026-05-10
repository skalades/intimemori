import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none ' +
                (active
                    ? 'border-accent text-textmain focus:border-accent'
                    : 'border-transparent text-textmuted hover:border-accent/50 hover:text-textmain focus:border-accent/50 focus:text-textmain') +
                className
            }
        >
            {children}
        </Link>
    );
}
