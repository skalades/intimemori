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
        name: '',
        category: '',
        description: '',
        base_price: '',
        duration: '',
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('services.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Tambah Layanan</h2>}
        >
            <Head title="Tambah Layanan" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Tambah Layanan Baru"
                    subtitle="Tambahkan jenis layanan baru ke sistem."
                    backHref={route('services.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <FormField label="Nama Layanan" error={errors.name} required>
                            <TextInput id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Nama layanan" required />
                        </FormField>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Kategori" error={errors.category} required>
                                <TextInput id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} placeholder="Wedding, Yearbook, dll." required />
                            </FormField>
                            <FormField label="Durasi" error={errors.duration}>
                                <TextInput id="duration" value={data.duration} onChange={(e) => setData('duration', e.target.value)} placeholder="2 Jam, 1 Hari" />
                            </FormField>
                        </div>

                        <FormField label="Harga Dasar" error={errors.base_price} required>
                            <TextInput id="base_price" type="number" value={data.base_price} onChange={(e) => setData('base_price', e.target.value)} placeholder="0" required />
                        </FormField>

                        <FormField label="Deskripsi" error={errors.description}>
                            <TextArea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} placeholder="Deskripsi layanan..." />
                        </FormField>

                        <div className="flex items-center gap-3">
                            <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="form-checkbox" />
                            <label htmlFor="is_active" className="text-sm text-textmuted">Layanan Aktif</label>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('services.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
