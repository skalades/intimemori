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

export default function Index({ crews }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('crews.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'no',
            label: 'No',
            render: (crew, index) => <span className="text-textmuted">{index + 1}</span>,
        },
        {
            key: 'name',
            label: 'Nama',
            render: (crew) => <span className="font-medium text-textmain">{crew.name}</span>,
        },
        {
            key: 'role',
            label: 'Peran',
            render: (crew) => <Badge variant="accent">{crew.role}</Badge>,
        },
        {
            key: 'phone',
            label: 'No. HP',
        },
        {
            key: 'bank_account',
            label: 'No. Rekening',
            render: (crew) => crew.bank_account || <span className="text-textmuted">-</span>,
        },
        {
            key: 'status',
            label: 'Status',
            render: (crew) => (
                <Badge variant={crew.is_active ? 'success' : 'danger'} dot>
                    {crew.is_active ? 'Aktif' : 'Tidak Aktif'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (crew) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('crews.edit', crew.id)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(crew.id)}>Hapus</Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Crew</h2>}
        >
            <Head title="Crew" />

            <PageContainer>
                <PageHeader
                    title="Daftar Crew"
                    subtitle="Kelola data anggota crew intimemori."
                    actions={
                        <>
                            <Button variant="secondary" href={route('crews.fees')}>Rekap Fee</Button>
                            <Button href={route('crews.create')}>Tambah Crew</Button>
                        </>
                    }
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={crews.data}
                        pagination={crews}
                        emptyTitle="Tidak ada data crew"
                        emptyDescription="Mulai dengan menambahkan crew pertama Anda."
                        emptyAction={<Button href={route('crews.create')} size="sm">Tambah Crew</Button>}
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Crew"
                message="Apakah Anda yakin ingin menghapus crew ini?"
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
