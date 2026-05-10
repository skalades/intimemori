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

export default function Index({ expenses }) {
    const { delete: destroy, processing } = useForm();
    const [deleteId, setDeleteId] = useState(null);

    const handleDelete = () => {
        destroy(route('expenses.destroy', deleteId), {
            onSuccess: () => setDeleteId(null),
        });
    };

    const columns = [
        {
            key: 'no',
            label: 'No',
            render: (exp, index) => <span className="text-textmuted">{index + 1}</span>,
        },
        {
            key: 'date',
            label: 'Tanggal',
            render: (exp) => new Date(exp.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        },
        {
            key: 'category',
            label: 'Kategori',
            render: (exp) => <span className="font-medium text-textmain">{exp.category}</span>,
        },
        {
            key: 'amount',
            label: 'Jumlah',
            render: (exp) => (
                <span className="text-danger font-medium font-mono">
                    Rp {parseFloat(exp.amount).toLocaleString('id-ID')}
                </span>
            ),
        },
        {
            key: 'note',
            label: 'Catatan',
            render: (exp) => exp.note || '-',
        },
        {
            key: 'actions',
            label: 'Aksi',
            render: (exp) => (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" href={route('expenses.edit', exp.id)}>Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => setDeleteId(exp.id)}>Hapus</Button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Manajemen Pengeluaran</h2>}
        >
            <Head title="Pengeluaran" />

            <PageContainer>
                <PageHeader
                    title="Daftar Pengeluaran"
                    subtitle="Catat dan kelola pengeluaran operasional."
                    actions={<Button href={route('expenses.create')}>Tambah Pengeluaran</Button>}
                />

                <Card padding={false}>
                    <DataTable
                        columns={columns}
                        data={expenses.data}
                        pagination={expenses}
                        emptyTitle="Tidak ada data pengeluaran"
                        emptyDescription="Mulai mencatat pengeluaran operasional Anda."
                        emptyAction={<Button href={route('expenses.create')} size="sm">Tambah Pengeluaran</Button>}
                    />
                </Card>
            </PageContainer>

            <ConfirmDialog
                show={deleteId !== null}
                title="Hapus Pengeluaran"
                message="Apakah Anda yakin ingin menghapus pengeluaran ini?"
                confirmLabel="Ya, Hapus"
                processing={processing}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </AuthenticatedLayout>
    );
}
