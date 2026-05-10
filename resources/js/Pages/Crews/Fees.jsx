import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import DataTable from '@/Components/data/DataTable';
import { Head } from '@inertiajs/react';

export default function Fees({ assignments }) {
    const columns = [
        {
            key: 'no',
            label: 'No',
            render: (a, index) => <span className="text-textmuted">{index + 1}</span>,
        },
        {
            key: 'crew',
            label: 'Crew',
            render: (a) => <span className="font-medium text-textmain">{a.crew?.name || '-'}</span>,
        },
        {
            key: 'role',
            label: 'Peran',
            render: (a) => a.crew?.role || '-',
        },
        {
            key: 'event',
            label: 'Event / Klien',
            render: (a) => (
                <div>
                    <div className="text-sm text-textmain">{a.booking?.client?.name || '-'}</div>
                    <div className="text-xs text-textmuted mt-0.5">{a.booking?.location || '-'}</div>
                </div>
            ),
        },
        {
            key: 'date',
            label: 'Tanggal Event',
            render: (a) => a.booking?.event_date
                ? new Date(a.booking.event_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                : '-',
        },
        {
            key: 'fee',
            label: 'Fee',
            render: (a) => (
                <span className="text-accent font-medium font-mono">
                    Rp {parseFloat(a.fee).toLocaleString('id-ID')}
                </span>
            ),
        },
        {
            key: 'note',
            label: 'Catatan',
            render: (a) => <span className="text-xs">{a.note || '-'}</span>,
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Rekap Fee Crew</h2>}
        >
            <Head title="Rekap Fee Crew" />

            <PageContainer>
                <PageHeader
                    title="Daftar Honor / Fee per Project"
                    subtitle="Rekap seluruh fee crew dari semua penugasan."
                    actions={<Button variant="secondary" href={route('crews.index')}>Kembali ke Daftar Crew</Button>}
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={assignments.data}
                        pagination={assignments}
                        emptyTitle="Tidak ada data penugasan atau fee"
                        emptyDescription="Fee akan muncul setelah crew ditugaskan ke booking."
                    />
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
