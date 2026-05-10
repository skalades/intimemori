import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import FormField from '@/Components/ui/FormField';
import SelectInput from '@/Components/ui/SelectInput';
import TextArea from '@/Components/ui/TextArea';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ package: pkg, services }) {
    const { data, setData, put, processing, errors } = useForm({
        service_id: pkg.service_id || '',
        name: pkg.name || '',
        price: pkg.price || '',
        details: pkg.details || '',
        is_active: pkg.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('packages.update', pkg.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Edit Paket</h2>}
        >
            <Head title="Edit Paket" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Edit Paket"
                    subtitle={`Mengubah data paket: ${pkg.name}`}
                    backHref={route('packages.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <FormField label="Layanan" error={errors.service_id} required>
                            <SelectInput id="service_id" value={data.service_id} onChange={(e) => setData('service_id', e.target.value)} required>
                                <option value="">Pilih Layanan</option>
                                {services.map((service) => (
                                    <option key={service.id} value={service.id}>{service.name}</option>
                                ))}
                            </SelectInput>
                        </FormField>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Nama Paket" error={errors.name} required>
                                <TextInput id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                            </FormField>
                            <FormField label="Harga" error={errors.price} required>
                                <TextInput id="price" type="number" value={data.price} onChange={(e) => setData('price', e.target.value)} required />
                            </FormField>
                        </div>

                        <FormField label="Detail Paket" error={errors.details}>
                            <TextArea id="details" value={data.details} onChange={(e) => setData('details', e.target.value)} />
                        </FormField>

                        <div className="flex items-center gap-3">
                            <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="form-checkbox" />
                            <label htmlFor="is_active" className="text-sm text-textmuted">Paket Aktif</label>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('packages.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Update'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
