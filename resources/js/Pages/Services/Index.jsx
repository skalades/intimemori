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

export default function Index({ services }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('services.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'name',
            label: 'Nama',
            render: (service) => (
                <div>
                    <div className="font-medium text-textmain">{service.name}</div>
                    {service.duration && <div className="text-xs text-textmuted mt-0.5">{service.duration}</div>}
                </div>
            ),
        },
        {
            key: 'category',
            label: 'Kategori',
            render: (service) => <span className="text-sm text-textmain">{service.category}</span>,
        },
        {
            key: 'base_price',
            label: 'Harga Dasar',
            render: (service) => (
                <span className="text-sm text-textmain font-mono">
                    Rp {new Intl.NumberFormat('id-ID').format(service.base_price)}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (service) => (
                <Badge variant={service.is_active ? 'success' : 'danger'} dot>
                    {service.is_active ? 'Aktif' : 'Non-aktif'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (service) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('services.edit', service.id)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(service.id)}>Hapus</Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Layanan</h2>}
        >
            <Head title="Layanan" />

            <PageContainer>
                <PageHeader
                    title="Daftar Layanan"
                    subtitle="Kelola jenis layanan yang ditawarkan intimemori."
                    actions={<Button href={route('services.create')}>Tambah Layanan</Button>}
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={services}
                        emptyTitle="Belum ada data layanan"
                        emptyDescription="Mulai dengan menambahkan layanan pertama Anda."
                        emptyAction={<Button href={route('services.create')} size="sm">Tambah Layanan</Button>}
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Layanan"
                message="Apakah Anda yakin ingin menghapus layanan ini?"
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
