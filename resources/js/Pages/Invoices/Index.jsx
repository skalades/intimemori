import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import DataTable from '@/Components/data/DataTable';
import { Head } from '@inertiajs/react';

export default function Index({ invoices }) {
    const columns = [
        {
            key: 'no',
            label: 'No',
            render: (inv, index) => <span className="text-textmuted">{index + 1}</span>,
        },
        {
            key: 'client',
            label: 'Klien',
            render: (inv) => <span className="font-medium text-textmain">{inv.booking?.client?.name}</span>,
        },
        {
            key: 'booking',
            label: 'Booking',
            render: (inv) => (
                <span className="text-sm">{inv.booking?.package?.service?.name} - {inv.booking?.package?.name}</span>
            ),
        },
        {
            key: 'total',
            label: 'Total',
            render: (inv) => (
                <span className="font-mono text-sm">Rp {parseFloat(inv.total_amount).toLocaleString('id-ID')}</span>
            ),
        },
        {
            key: 'dp',
            label: 'DP',
            render: (inv) => (
                <span className="font-mono text-sm">Rp {parseFloat(inv.dp_amount).toLocaleString('id-ID')}</span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (inv) => <Badge status={inv.status} dot />,
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (inv) => (
                <Button variant="ghost" size="sm" href={`/invoices/${inv.id}`}>Detail</Button>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Invoice</h2>}
        >
            <Head title="Invoice" />

            <PageContainer>
                <PageHeader
                    title="Daftar Invoice"
                    subtitle="Kelola invoice dan pembayaran klien."
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={invoices.data}
                        pagination={invoices}
                        emptyTitle="Tidak ada data invoice"
                        emptyDescription="Invoice akan otomatis dibuat saat booking baru ditambahkan."
                    />
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
