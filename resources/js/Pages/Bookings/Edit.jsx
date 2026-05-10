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

export default function Edit({ booking, clients, packages, crews, busyCrewIds = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        client_id: booking.client_id || '',
        package_id: booking.package_id || '',
        event_date: booking.event_date ? booking.event_date.slice(0, 10) : '',
        location: booking.location || '',
        status: booking.status || 'pending',
        notes: booking.notes || '',
        assignments: booking.crews ? booking.crews.map(crew => ({
            crew_id: crew.id,
            fee: crew.pivot.fee,
            note: crew.pivot.note || '',
        })) : [],
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('bookings.update', booking.id));
    };

    const addAssignment = () => {
        setData('assignments', [
            ...data.assignments,
            { crew_id: '', fee: 0, note: '' }
        ]);
    };

    const removeAssignment = (index) => {
        const newAssignments = [...data.assignments];
        newAssignments.splice(index, 1);
        setData('assignments', newAssignments);
    };

    const updateAssignment = (index, field, value) => {
        const newAssignments = [...data.assignments];
        newAssignments[index][field] = value;
        setData('assignments', newAssignments);
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-lg font-semibold text-textmain font-accent">Edit Booking</h2>}
        >
            <Head title="Edit Booking" />

            <PageContainer size="narrow">
                <PageHeader
                    title="Edit Booking"
                    subtitle={`Booking untuk ${booking.client?.name || 'Klien'}`}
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
                                <TextInput id="location" value={data.location} onChange={(e) => setData('location', e.target.value)} required />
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
                            <TextArea id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} />
                        </FormField>

                        {/* Crew Assignment Section */}
                        <div className="border-t border-white/[0.06] pt-5">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-base font-semibold text-textmain">Penugasan Crew</h3>
                                <Button type="button" size="sm" onClick={addAssignment}>Tambah Crew</Button>
                            </div>

                            {data.assignments.length === 0 ? (
                                <p className="text-sm text-textmuted">Belum ada crew yang ditugaskan.</p>
                            ) : (
                                <div className="space-y-3">
                                    {data.assignments.map((assignment, index) => (
                                        <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end glass-card p-4">
                                            <FormField label="Crew">
                                                <SelectInput
                                                    value={assignment.crew_id}
                                                    onChange={(e) => updateAssignment(index, 'crew_id', e.target.value)}
                                                    required
                                                >
                                                    <option value="">Pilih Crew</option>
                                                    {crews.map((crew) => {
                                                        const isBusy = busyCrewIds.includes(crew.id);
                                                        return (
                                                            <option
                                                                key={crew.id}
                                                                value={crew.id}
                                                                disabled={isBusy && assignment.crew_id !== crew.id}
                                                            >
                                                                {crew.name} ({crew.role}) {isBusy ? '- Sibuk' : ''}
                                                            </option>
                                                        );
                                                    })}
                                                </SelectInput>
                                            </FormField>
                                            <FormField label="Fee (Rp)">
                                                <TextInput
                                                    type="number"
                                                    value={assignment.fee}
                                                    onChange={(e) => updateAssignment(index, 'fee', e.target.value)}
                                                    required
                                                    min="0"
                                                />
                                            </FormField>
                                            <FormField label="Catatan">
                                                <TextInput
                                                    value={assignment.note}
                                                    onChange={(e) => updateAssignment(index, 'note', e.target.value)}
                                                    placeholder="Catatan tugas"
                                                />
                                            </FormField>
                                            <div className="flex justify-end pb-1">
                                                <Button type="button" variant="danger" size="sm" onClick={() => removeAssignment(index)}>
                                                    Hapus
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {errors.assignments && <p className="form-error mt-2">{errors.assignments}</p>}
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/[0.06]">
                            <Button variant="secondary" href={route('bookings.index')}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Update'}</Button>
                        </div>
                    </form>
                </Card>
            </PageContainer>
        </AuthenticatedLayout>
    );
}
