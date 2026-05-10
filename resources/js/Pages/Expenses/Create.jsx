import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import FormField from '@/Components/ui/FormField';
import TextArea from '@/Components/ui/TextArea';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        category: '',
        amount: '',
        date: new Date().toISOString().slice(0, 10),
        note: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('expenses.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Tambah Pengeluaran</h2>}
        >
            <Head title="Tambah Pengeluaran" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Tambah Pengeluaran"
                    subtitle="Catat pengeluaran operasional baru."
                    backHref={route('expenses.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Kategori" error={errors.category} required>
                                <TextInput id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} placeholder="Transport, Konsumsi, Alat" required />
                            </FormField>
                            <FormField label="Tanggal" error={errors.date} required>
                                <TextInput id="date" type="date" value={data.date} onChange={(e) => setData('date', e.target.value)} required />
                            </FormField>
                        </div>

                        <FormField label="Jumlah (Rp)" error={errors.amount} required>
                            <TextInput id="amount" type="number" value={data.amount} onChange={(e) => setData('amount', e.target.value)} placeholder="0" required />
                        </FormField>

                        <FormField label="Catatan" error={errors.note}>
                            <TextArea id="note" value={data.note} onChange={(e) => setData('note', e.target.value)} placeholder="Keterangan tambahan" rows={3} />
                        </FormField>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('expenses.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
