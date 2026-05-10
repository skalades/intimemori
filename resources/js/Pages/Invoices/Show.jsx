import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Show({ invoice }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        invoice_id: invoice.id,
        amount: '',
        method: 'transfer',
        paid_at: new Date().toISOString().slice(0, 16), // datetime-local format
        note: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('payments.store'), {
            onSuccess: () => reset('amount', 'note'),
        });
    };

    // Calculate remaining balance
    const totalPaid = invoice.payments?.reduce((sum, payment) => sum + parseFloat(payment.amount), 0) || 0;
    const balance = parseFloat(invoice.total_amount) - totalPaid;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-textmain font-accent">
                    Detail Invoice #{invoice.id}
                </h2>
            }
        >
            <Head title={`Invoice #${invoice.id}`} />

            <div className="mx-auto max-w-7xl space-y-6">
                <div className="flex justify-between items-center">
                    <Link href={route('invoices.index')} className="text-accent hover:underline">
                        &larr; Kembali ke Daftar
                    </Link>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        invoice.status === 'paid' ? 'bg-success/20 text-success' :
                        invoice.status === 'partial' ? 'bg-warning/20 text-warning' :
                        invoice.status === 'pending' ? 'bg-accent/20 text-accent' :
                        'bg-danger/20 text-danger'
                    }`}>
                        {invoice.status.toUpperCase()}
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Invoice & Client Info */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white/5 backdrop-blur-md border border-accent/10 rounded-lg p-6 shadow-xl text-textmain">
                            <h3 className="text-lg font-semibold font-accent mb-4 border-b border-white/5 pb-2">Informasi Invoice</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-sm text-textmuted">Klien</div>
                                    <div className="font-medium">{invoice.booking?.client?.name}</div>
                                    <div className="text-sm text-textmuted">{invoice.booking?.client?.phone}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-textmuted">Booking</div>
                                    <div className="font-medium">{invoice.booking?.package?.service?.name}</div>
                                    <div className="text-sm text-textmuted">{invoice.booking?.package?.name}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-textmuted">Tanggal Event</div>
                                    <div className="font-medium">{new Date(invoice.booking?.event_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                                </div>
                                <div>
                                    <div className="text-sm text-textmuted">Lokasi</div>
                                    <div className="font-medium">{invoice.booking?.location}</div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-md border border-accent/10 rounded-lg p-6 shadow-xl text-textmain">
                            <h3 className="text-lg font-semibold font-accent mb-4 border-b border-white/5 pb-2">Rincian Biaya</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-textmuted">Total Biaya</span>
                                    <span className="font-medium">Rp {parseFloat(invoice.total_amount).toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-textmuted">Minimal DP</span>
                                    <span className="font-medium">Rp {parseFloat(invoice.dp_amount).toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between border-t border-white/5 pt-2">
                                    <span className="text-textmuted">Total Dibayar</span>
                                    <span className="font-medium text-success">Rp {totalPaid.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between border-t border-white/5 pt-2 text-lg font-bold">
                                    <span>Sisa Tagihan</span>
                                    <span className={balance > 0 ? 'text-warning' : 'text-success'}>
                                        Rp {balance.toLocaleString('id-ID')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Payment History */}
                        <div className="bg-white/5 backdrop-blur-md border border-accent/10 rounded-lg p-6 shadow-xl text-textmain">
                            <h3 className="text-lg font-semibold font-accent mb-4 border-b border-white/5 pb-2">Riwayat Pembayaran</h3>
                            {invoice.payments?.length === 0 ? (
                                <p className="text-textmuted">Belum ada riwayat pembayaran.</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-textmuted">
                                        <thead className="text-xs uppercase text-textmain bg-white/5">
                                            <tr>
                                                <th scope="col" className="px-4 py-2">Tanggal</th>
                                                <th scope="col" className="px-4 py-2">Metode</th>
                                                <th scope="col" className="px-4 py-2 text-right">Jumlah</th>
                                                <th scope="col" className="px-4 py-2">Catatan</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {invoice.payments.map((payment) => (
                                                <tr key={payment.id} className="border-b border-white/5">
                                                    <td className="px-4 py-2">{new Date(payment.paid_at).toLocaleString('id-ID')}</td>
                                                    <td className="px-4 py-2 uppercase">{payment.method}</td>
                                                    <td className="px-4 py-2 text-right text-textmain font-medium">Rp {parseFloat(payment.amount).toLocaleString('id-ID')}</td>
                                                    <td className="px-4 py-2">{payment.note}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Add Payment Form */}
                    <div className="md:col-span-1">
                        <div className="bg-white/5 backdrop-blur-md border border-accent/10 rounded-lg p-6 shadow-xl text-textmain sticky top-6">
                            <h3 className="text-lg font-semibold font-accent mb-4 border-b border-white/5 pb-2">Catat Pembayaran</h3>
                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-medium text-textmuted">Jumlah Pembayaran</label>
                                    <input
                                        type="number"
                                        id="amount"
                                        value={data.amount}
                                        onChange={(e) => setData('amount', e.target.value)}
                                        className="mt-1 block w-full bg-surface border border-accent/20 rounded-md shadow-sm text-textmain focus:border-accent focus:ring-accent"
                                        placeholder="0"
                                        required
                                    />
                                    {errors.amount && <div className="text-danger text-xs mt-1">{errors.amount}</div>}
                                </div>

                                <div>
                                    <label htmlFor="method" className="block text-sm font-medium text-textmuted">Metode</label>
                                    <select
                                        id="method"
                                        value={data.method}
                                        onChange={(e) => setData('method', e.target.value)}
                                        className="mt-1 block w-full bg-surface border border-accent/20 rounded-md shadow-sm text-textmain focus:border-accent focus:ring-accent"
                                    >
                                        <option value="transfer">Transfer</option>
                                        <option value="cash">Tunai</option>
                                    </select>
                                    {errors.method && <div className="text-danger text-xs mt-1">{errors.method}</div>}
                                </div>

                                <div>
                                    <label htmlFor="paid_at" className="block text-sm font-medium text-textmuted">Tanggal & Waktu</label>
                                    <input
                                        type="datetime-local"
                                        id="paid_at"
                                        value={data.paid_at}
                                        onChange={(e) => setData('paid_at', e.target.value)}
                                        className="mt-1 block w-full bg-surface border border-accent/20 rounded-md shadow-sm text-textmain focus:border-accent focus:ring-accent"
                                        required
                                    />
                                    {errors.paid_at && <div className="text-danger text-xs mt-1">{errors.paid_at}</div>}
                                </div>

                                <div>
                                    <label htmlFor="note" className="block text-sm font-medium text-textmuted">Catatan</label>
                                    <textarea
                                        id="note"
                                        value={data.note}
                                        onChange={(e) => setData('note', e.target.value)}
                                        className="mt-1 block w-full bg-surface border border-accent/20 rounded-md shadow-sm text-textmain focus:border-accent focus:ring-accent"
                                        rows="3"
                                        placeholder="Misal: Pembayaran DP, Pelunasan"
                                    ></textarea>
                                    {errors.note && <div className="text-danger text-xs mt-1">{errors.note}</div>}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing || balance <= 0}
                                    className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                                        balance <= 0
                                            ? 'bg-success/50 text-white cursor-not-allowed'
                                            : 'bg-accent text-surface hover:bg-accent/80'
                                    }`}
                                >
                                    {balance <= 0 ? 'Lunas' : 'Simpan Pembayaran'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
