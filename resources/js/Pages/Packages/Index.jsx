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

export default function Index({ packages }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('packages.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'name',
            label: 'Nama Paket',
            render: (pkg) => (
                <div>
                    <div className="font-medium text-textmain">{pkg.name}</div>
                    {pkg.details && <div className="text-xs text-textmuted mt-0.5 line-clamp-1">{pkg.details}</div>}
                </div>
            ),
        },
        {
            key: 'service',
            label: 'Layanan',
            render: (pkg) => <span className="text-sm text-textmain">{pkg.service?.name || '-'}</span>,
        },
        {
            key: 'price',
            label: 'Harga',
            render: (pkg) => (
                <span className="text-sm text-textmain font-mono">
                    Rp {new Intl.NumberFormat('id-ID').format(pkg.price)}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (pkg) => (
                <Badge variant={pkg.is_active ? 'success' : 'danger'} dot>
                    {pkg.is_active ? 'Aktif' : 'Non-aktif'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (pkg) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('packages.edit', pkg.id)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(pkg.id)}>Hapus</Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Paket</h2>}
        >
            <Head title="Paket" />

            <PageContainer>
                <PageHeader
                    title="Daftar Paket"
                    subtitle="Kelola paket layanan intimemori."
                    actions={<Button href={route('packages.create')}>Tambah Paket</Button>}
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={packages}
                        emptyTitle="Belum ada data paket"
                        emptyDescription="Mulai dengan menambahkan paket pertama Anda."
                        emptyAction={<Button href={route('packages.create')} size="sm">Tambah Paket</Button>}
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Paket"
                message="Apakah Anda yakin ingin menghapus paket ini?"
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
