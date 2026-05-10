import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from '@/Components/layout/PageContainer';
import PageHeader from '@/Components/layout/PageHeader';
import Card from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import FormField from '@/Components/ui/FormField';
import SelectInput from '@/Components/ui/SelectInput';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        role: '',
        phone: '',
        bank_account: '',
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('crews.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Tambah Crew</h2>}
        >
            <Head title="Tambah Crew" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Tambah Crew Baru"
                    subtitle="Tambahkan anggota crew baru ke tim intimemori."
                    backHref={route('crews.index')}
                    backLabel="Kembali ke Daftar"
                />

                <Card>
                    <form onSubmit={submit} className="space-y-5">
                        <FormField label="Nama Lengkap" error={errors.name} required>
                            <TextInput id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Nama lengkap crew" required />
                        </FormField>

                        <FormField label="Peran" error={errors.role} required>
                            <SelectInput id="role" value={data.role} onChange={(e) => setData('role', e.target.value)} required>
                                <option value="">Pilih Peran</option>
                                <option value="Fotografer">Fotografer</option>
                                <option value="Videografer">Videografer</option>
                                <option value="Editor">Editor</option>
                                <option value="Asisten">Asisten</option>
                            </SelectInput>
                        </FormField>

                        <FormField label="No. HP / WhatsApp" error={errors.phone} required>
                            <TextInput id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} placeholder="08xxxxxxxxxx" required />
                        </FormField>

                        <FormField label="No. Rekening" error={errors.bank_account} hint="Format: Bank - No Rekening (a.n Nama)">
                            <TextInput id="bank_account" value={data.bank_account} onChange={(e) => setData('bank_account', e.target.value)} placeholder="Bank - No Rekening (a.n Nama)" />
                        </FormField>

                        <div className="flex items-center gap-3">
                            <input type="checkbox" id="is_active" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="form-checkbox" />
                            <label htmlFor="is_active" className="text-sm text-textmuted">Crew Aktif</label>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <Button variant="secondary" href={route('crews.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
