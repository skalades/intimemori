import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center pt-6 sm:pt-0 relative overflow-hidden">
            {/* Background elements to enhance the dark teal atmosphere */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent/10 blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[100px] pointer-events-none"></div>

            <div className="z-10 mb-8 flex flex-col items-center">
                <Link href="/">
                    <h1 className="font-accent text-4xl italic font-semibold text-white tracking-wider">
                        intimemori<span className="text-accent not-italic">.</span>
                    </h1>
                </Link>
                <p className="text-textmuted text-sm mt-2 uppercase tracking-[0.2em]">Creative Universe</p>
            </div>

            <div className="z-10 w-full sm:max-w-md px-8 py-10 glass-card">
                {children}
            </div>
        </div>
    );
}
