import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import StatCard from '@/Components/data/StatCard';
import Card from '@/Components/ui/Card';
import { Head } from '@inertiajs/react';

export default function Dashboard({ totalClients, totalBookings, totalServices, upcomingBookings = [], todayBookings = [] }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-lg font-semibold text-textmain font-accent">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <PageContainer>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <StatCard
                        label="Total Klien"
                        value={totalClients}
                        icon={
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        }
                    />
                    <StatCard
                        label="Total Booking"
                        value={totalBookings}
                        icon={
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        }
                    />
                    <StatCard
                        label="Total Layanan"
                        value={totalServices}
                        icon={
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        }
                    />
                </div>

                {/* Bookings Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Booking Hari Ini */}
                    <Card>
                        <Card.Header title="Booking Hari Ini" />
                        {todayBookings.length === 0 ? (
                            <p className="text-sm text-textmuted">Tidak ada booking untuk hari ini.</p>
                        ) : (
                            <ul className="space-y-3">
                                {todayBookings.map((booking) => (
                                    <li key={booking.id} className="border-b border-white/[0.04] pb-3 last:border-0 last:pb-0">
                                        <div className="font-medium text-textmain text-sm">{booking.client?.name}</div>
                                        <div className="text-xs text-textmuted mt-0.5">{booking.package?.service?.name} - {booking.package?.name}</div>
                                        <div className="text-xs text-accent mt-0.5">{booking.location}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Card>

                    {/* Booking Mendatang */}
                    <Card>
                        <Card.Header title="Booking Mendatang" />
                        {upcomingBookings.length === 0 ? (
                            <p className="text-sm text-textmuted">Tidak ada booking mendatang.</p>
                        ) : (
                            <ul className="space-y-3">
                                {upcomingBookings.map((booking) => (
                                    <li key={booking.id} className="border-b border-white/[0.04] pb-3 last:border-0 last:pb-0">
                                        <div className="font-medium text-textmain text-sm">{booking.client?.name}</div>
                                        <div className="text-xs text-textmuted mt-0.5">{booking.package?.service?.name} - {booking.package?.name}</div>
                                        <div className="text-xs text-textmuted mt-0.5">
                                            {new Date(booking.event_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Card>
                </div>

                {/* Welcome Card */}
                <Card>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-textmain">Selamat Datang di Sistem Management intimemori</h3>
                            <p className="text-sm text-textmuted mt-1">Gunakan menu di samping untuk mengelola data klien, layanan, paket, dan booking.</p>
                        </div>
                    </div>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
