import Dropdown from '@/Components/Dropdown';
import SidebarNav from '@/Components/SidebarNav';
import { usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    return (
        <div className="min-h-screen bg-surface text-textmain flex">
            {/* Sidebar */}
            <SidebarNav />

            {/* Main Content Area */}
            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
                {/* Top Bar / Header */}
                <header className="bg-primary/80 backdrop-blur-xl border-b border-white/[0.06] h-14 flex items-center justify-between px-6 sticky top-0 z-30">
                    <div className="pl-10 lg:pl-0">
                        {header ? (
                            header
                        ) : (
                            <h2 className="text-lg font-semibold text-textmain font-accent">
                                intimemori
                            </h2>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        {/* User Dropdown */}
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-2 rounded-lg bg-surface-raised px-3 py-2 text-sm font-medium text-textmain hover:bg-surface-overlay focus:outline-none transition-all duration-200 border border-white/[0.06]"
                                >
                                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                                        <span className="text-xs font-semibold text-accent">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="hidden sm:inline">{user.name}</span>
                                    <svg className="w-3.5 h-3.5 text-textmuted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>
                                    Profile
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
