import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import DataTable from '@/Components/data/DataTable';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmDialog from '@/Components/feedback/ConfirmDialog';

export default function Index({ bookings }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('bookings.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'client',
            label: 'Klien',
            render: (booking) => (
                <div>
                    <div className="font-medium text-textmain">{booking.client?.name || '-'}</div>
                    <div className="text-xs text-textmuted mt-0.5">{booking.location}</div>
                </div>
            ),
        },
        {
            key: 'package',
            label: 'Paket',
            render: (booking) => (
                <div>
                    <div className="text-sm text-textmain">{booking.package?.name || '-'}</div>
                    <div className="text-xs text-textmuted mt-0.5">{booking.package?.service?.name || '-'}</div>
                </div>
            ),
        },
        {
            key: 'event_date',
            label: 'Tanggal',
            render: (booking) => (
                <span className="text-sm text-textmain">
                    {new Date(booking.event_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
            ),
        },
        {
            key: 'crews',
            label: 'Crew',
            render: (booking) => (
                <span className="text-sm">
                    {booking.crews && booking.crews.length > 0
                        ? booking.crews.map(crew => crew.name).join(', ')
                        : <span className="text-textmuted">Belum ada</span>
                    }
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (booking) => <Badge status={booking.status} dot />,
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (booking) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('bookings.edit', booking.id)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(booking.id)}>Hapus</Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Booking</h2>}
        >
            <Head title="Booking" />

            <PageContainer>
                <PageHeader
                    title="Daftar Booking"
                    subtitle="Kelola jadwal dan pesanan klien."
                    actions={<Button href={route('bookings.create')}>Tambah Booking</Button>}
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={bookings}
                        emptyTitle="Belum ada data booking"
                        emptyDescription="Mulai dengan menambahkan booking pertama Anda."
                        emptyAction={<Button href={route('bookings.create')} size="sm">Tambah Booking</Button>}
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Booking"
                message="Apakah Anda yakin ingin menghapus booking ini? Semua data terkait (penugasan crew, invoice) juga akan terpengaruh."
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
