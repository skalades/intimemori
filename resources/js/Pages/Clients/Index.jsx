import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import DataTable from '@/Components/data/DataTable';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmDialog from '@/Components/feedback/ConfirmDialog';

export default function Index({ clients }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('clients.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'name',
            label: 'Nama',
            render: (client) => (
                <div>
                    <div className="font-medium text-textmain">{client.name}</div>
                    {client.social_media && (
                        <div className="text-xs text-textmuted mt-0.5">{client.social_media}</div>
                    )}
                </div>
            ),
        },
        {
            key: 'contact',
            label: 'Kontak',
            render: (client) => (
                <div>
                    <div className="text-sm text-textmain">{client.phone || '-'}</div>
                    <div className="text-xs text-textmuted mt-0.5">{client.email || '-'}</div>
                </div>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (client) => <Badge status={client.status} dot />,
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (client) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('clients.edit', client.id)}>
                        Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(client.id)}>
                        Hapus
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-lg font-semibold text-textmain font-accent">
                    Manajemen Klien
                </h2>
            }
        >
            <Head title="Klien" />

            <PageContainer>
                <PageHeader
                    title="Daftar Klien"
                    subtitle="Kelola data klien intimemori di sini."
                    actions={
                        <Button href={route('clients.create')}>
                            Tambah Klien
                        </Button>
                    }
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={clients}
                        emptyTitle="Belum ada data klien"
                        emptyDescription="Mulai dengan menambahkan klien pertama Anda."
                        emptyAction={
                            <Button href={route('clients.create')} size="sm">
                                Tambah Klien
                            </Button>
                        }
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Klien"
                message="Apakah Anda yakin ingin menghapus klien ini? Data yang sudah dihapus tidak dapat dikembalikan."
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
