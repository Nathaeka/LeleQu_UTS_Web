import React, { useEffect, useState } from 'react';
import { BellRing, CheckCheck, RefreshCw, Phone, Calendar, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'READY', 'COMPLETED', 'CANCELLED'];

const STATUS_STYLES = {
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
    READY: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    COMPLETED: 'bg-neutral-100 text-neutral-700 border-neutral-200',
    CANCELLED: 'bg-red-50 text-red-700 border-red-200',
};

export const ManageOrders = () => {
    const { showToast } = useApp();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const getToken = () =>
        localStorage.getItem('token') || localStorage.getItem('access_token') || '';

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/orders`, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            if (!res.ok) throw new Error('Gagal memuat daftar pesanan.');
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : []);
        } catch (err) {
            showToast(err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleMarkAllRead = async () => {
        try {
            const res = await fetch(`${API_URL}/orders/read-all`, {
                method: 'PATCH',
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            if (!res.ok) throw new Error('Gagal menandai notifikasi.');
            setOrders((prev) => prev.map((o) => ({ ...o, isRead: true })));
            showToast('Semua pesanan baru ditandai sudah dibaca.', 'success');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    const handleStatusChange = async (orderId, status) => {
        try {
            const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`,
                },
                body: JSON.stringify({ status }),
            });
            if (!res.ok) throw new Error('Gagal memperbarui status pesanan.');
            const updated = await res.json();
            setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
            showToast(`Status pesanan #${orderId} diubah ke ${status}.`, 'success');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    const formatRupiah = (val) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(val || 0);

    const unreadCount = orders.filter((o) => !o.isRead).length;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-[#123F2E] flex items-center gap-2">
                        <span>Pesanan Masuk</span>
                        {unreadCount > 0 && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                                <BellRing className="w-3.5 h-3.5" />
                                {unreadCount} Baru
                            </span>
                        )}
                    </h1>
                    <p className="text-xs text-[#6B786F] mt-1">
                        Daftar pesanan pickup customer yang masuk dari formulir website.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                        <button
                            onClick={handleMarkAllRead}
                            className="px-3.5 py-2 rounded-xl bg-[#E8F3E9] text-[#1B6044] hover:bg-[#78B98B]/30 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                            <CheckCheck className="w-4 h-4" />
                            <span>Tandai Semua Dibaca</span>
                        </button>
                    )}
                    <button
                        onClick={fetchOrders}
                        className="px-3.5 py-2 rounded-xl bg-white border border-neutral-200 hover:bg-neutral-50 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                        <span>Refresh</span>
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200/90 overflow-hidden">
                {loading ? (
                    <div className="p-10 text-center text-sm text-[#6B786F]">Memuat pesanan...</div>
                ) : orders.length === 0 ? (
                    <div className="p-10 text-center text-sm text-[#6B786F]">
                        Belum ada pesanan masuk saat ini.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-neutral-50 border-b border-neutral-200 text-[#52605C] uppercase tracking-wider text-[10px]">
                                <tr>
                                    <th className="px-4 py-3 font-bold">Kode</th>
                                    <th className="px-4 py-3 font-bold">Customer</th>
                                    <th className="px-4 py-3 font-bold">Produk & Jumlah</th>
                                    <th className="px-4 py-3 font-bold">Jadwal Ambil</th>
                                    <th className="px-4 py-3 font-bold">Total</th>
                                    <th className="px-4 py-3 font-bold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {orders.map((order) => (
                                    <tr
                                        key={order.id}
                                        className={!order.isRead ? 'bg-emerald-50/40' : 'hover:bg-neutral-50/70'}
                                    >
                                        <td className="px-4 py-3.5 font-bold text-[#123F2E] whitespace-nowrap">
                                            <span>LQ-{String(order.id).padStart(4, '0')}</span>
                                            {!order.isRead && (
                                                <span className="ml-2 px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                                                    Baru
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-bold text-[#202923]">{order.customerName}</div>
                                            <div className="text-[#6B786F] flex items-center gap-1 mt-0.5">
                                                <Phone className="w-3 h-3" />
                                                <span>{order.customerPhone}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <div className="font-semibold text-[#202923]">
                                                {order.product?.name || `Produk #${order.productId}`}
                                            </div>
                                            <div className="text-[#6B786F]">{order.quantityKg} kg</div>
                                            {order.notes && (
                                                <div className="text-[11px] italic text-neutral-500 mt-0.5">
                                                    "{order.notes}"
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap text-[#52605C]">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                <span>{new Date(order.pickupDate).toLocaleDateString('id-ID')}</span>
                                            </div>
                                            <div className="flex items-center gap-1 mt-0.5">
                                                <Clock className="w-3 h-3" />
                                                <span>{order.pickupTime}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 font-bold text-[#123F2E] whitespace-nowrap">
                                            {formatRupiah(order.totalPrice)}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold focus:outline-none cursor-pointer ${STATUS_STYLES[order.status] || STATUS_STYLES.PENDING
                                                    }`}
                                            >
                                                {STATUS_OPTIONS.map((st) => (
                                                    <option key={st} value={st}>
                                                        {st}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};