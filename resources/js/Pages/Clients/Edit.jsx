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

export default function Edit({ client }) {
    const { data, setData, put, processing, errors } = useForm({
        name: client.name || '',
        phone: client.phone || '',
        email: client.email || '',
        social_media: client.social_media || '',
        notes: client.notes || '',
        status: client.status || 'prospect',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('clients.update', client.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-lg font-semibold text-textmain font-accent">
                    Edit Klien
                </h2>
            }
        >
            <Head title="Edit Klien" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Edit Data Klien"
                    subtitle={`Mengubah data klien: ${client.name}`}
                    backHref={route('clients.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <FormField label="Nama" error={errors.name} required>
                            <TextInput
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Nama lengkap klien"
                                required
                            />
                        </FormField>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <FormField label="No. HP" error={errors.phone}>
                                <TextInput
                                    id="phone"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    placeholder="08xxxxxxxxxx"
                                />
                            </FormField>

                            <FormField label="Email" error={errors.email}>
                                <TextInput
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="email@contoh.com"
                                />
                            </FormField>
                        </div>

                        <FormField label="Media Sosial" error={errors.social_media} hint="Contoh: @username">
                            <TextInput
                                id="social_media"
                                value={data.social_media}
                                onChange={(e) => setData('social_media', e.target.value)}
                                placeholder="@username"
                            />
                        </FormField>

                        <FormField label="Status" error={errors.status}>
                            <SelectInput
                                id="status"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                            >
                                <option value="prospect">Prospect</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                            </SelectInput>
                        </FormField>

                        <FormField label="Catatan" error={errors.notes}>
                            <TextArea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                placeholder="Catatan tambahan tentang klien..."
                            />
                        </FormField>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('clients.index')}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Menyimpan...' : 'Update'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
