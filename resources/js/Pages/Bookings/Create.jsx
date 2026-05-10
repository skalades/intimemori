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

export default function Create({ clients, packages }) {
    const { data, setData, post, processing, errors } = useForm({
        client_id: '',
        package_id: '',
        event_date: '',
        location: '',
        status: 'pending',
        notes: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('bookings.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Tambah Booking</h2>}
        >
            <Head title="Tambah Booking" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Tambah Booking Baru"
                    subtitle="Buat booking baru untuk klien."
                    backHref={route('bookings.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Klien" error={errors.client_id} required>
                                <SelectInput id="client_id" value={data.client_id} onChange={(e) => setData('client_id', e.target.value)} required>
                                    <option value="">Pilih Klien</option>
                                    {clients.map((client) => (
                                        <option key={client.id} value={client.id}>{client.name}</option>
                                    ))}
                                </SelectInput>
                            </FormField>

                            <FormField label="Paket" error={errors.package_id} required>
                                <SelectInput id="package_id" value={data.package_id} onChange={(e) => setData('package_id', e.target.value)} required>
                                    <option value="">Pilih Paket</option>
                                    {packages.map((pkg) => (
                                        <option key={pkg.id} value={pkg.id}>{pkg.name} ({pkg.service?.name})</option>
                                    ))}
                                </SelectInput>
                            </FormField>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="Tanggal Event" error={errors.event_date} required>
                                <TextInput id="event_date" type="date" value={data.event_date} onChange={(e) => setData('event_date', e.target.value)} required />
                            </FormField>

                            <FormField label="Lokasi" error={errors.location} required>
                                <TextInput id="location" value={data.location} onChange={(e) => setData('location', e.target.value)} placeholder="Lokasi event" required />
                            </FormField>
                        </div>

                        <FormField label="Status" error={errors.status}>
                            <SelectInput id="status" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="on_progress">On Progress</option>
                                <option value="completed">Completed</option>
                                <option value="canceled">Canceled</option>
                            </SelectInput>
                        </FormField>

                        <FormField label="Catatan" error={errors.notes}>
                            <TextArea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} placeholder="Catatan tambahan..." />
                        </FormField>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('bookings.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
