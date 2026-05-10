import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import FormField from '@/Components/ui/FormField';
import TextArea from '@/Components/ui/TextArea';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ service }) {
    const { data, setData, put, processing, errors } = useForm({
        name: service.name || '',
        category: service.category || '',
        description: service.description || '',
        base_price: service.base_price || '',
        duration: service.duration || '',
        is_active: service.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('services.update', service.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Edit Layanan</h2>}
        >
            <Head title="Edit Layanan" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Edit Layanan"
                    subtitle={`Mengubah data layanan: ${service.name}`}
                    backHref={route('services.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <FormField label="Nama Layanan" error={errors.name} required>
                            <TextInput id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                        </FormField>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Kategori" error={errors.category} required>
                                <TextInput id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} required placeholder="Wedding, Yearbook, dll." />
                            </FormField>
                            <FormField label="Durasi" error={errors.duration}>
                                <TextInput id="duration" value={data.duration} onChange={(e) => setData('duration', e.target.value)} placeholder="2 Jam, 1 Hari" />
                            </FormField>
                        </div>

                        <FormField label="Harga Dasar" error={errors.base_price} required>
                            <TextInput id="base_price" type="number" value={data.base_price} onChange={(e) => setData('base_price', e.target.value)} required />
                        </FormField>

                        <FormField label="Deskripsi" error={errors.description}>
                            <TextArea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} />
                        </FormField>

                        <div className="flex items-center gap-3">
                            <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="form-checkbox" />
                            <label htmlFor="is_active" className="text-sm text-textmuted">Layanan Aktif</label>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('services.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Update'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
