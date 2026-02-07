import React, { useState, useEffect } from 'react';
import { fetchAllCustomers } from '../api/api';
import NavBar from '../components/NavBar';
import { Search, Filter, Clock, CheckCircle, Coffee, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const fetchOrders = async () => {
        try {
            const data = await fetchAllCustomers();
            setOrders(data.sort((a, b) => new Date(b.arrivalTime) - new Date(a.arrivalTime)));
            setLoading(false);
        } catch (error) {
            console.error('Error fetching orders:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000);
        return () => clearInterval(interval);
    }, []);

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order.id.toString().includes(searchTerm) ||
            (order.customerName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.drinkType.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const formatStatus = (status) => {
        if (status === 'SERVING') return 'PREPARING';
        if (status === 'ABANDONED') return 'ABANDONED';
        return status;
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'DONE': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            case 'SERVING': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            case 'WAITING': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
            case 'ABANDONED': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
            default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-[1920px] mx-auto space-y-6">
                <NavBar />

                <div className="glass-card p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div>
                            <h2 className="text-3xl font-black text-white font-display uppercase tracking-tight flex items-center gap-3">
                                <Coffee className="w-8 h-8 text-amber-500" />
                                Order History
                            </h2>
                            <p className="text-slate-500 font-medium mt-1">View and manage all customer requests for today</p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="relative w-full sm:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-slate-950/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all font-medium"
                                />
                            </div>

                            <div className="flex bg-slate-950/50 p-1 rounded-xl border border-white/10 overflow-x-auto sm:overflow-visible">
                                {['ALL', 'WAITING', 'SERVING', 'DONE', 'ABANDONED'].map(status => (
                                    <button
                                        key={status}
                                        onClick={() => setStatusFilter(status)}
                                        className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${statusFilter === status
                                            ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20'
                                            : 'text-slate-500 hover:text-slate-300'
                                            }`}
                                    >
                                        {formatStatus(status)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-separate border-spacing-y-3">
                            <thead>
                                <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                                    <th className="px-6 py-4">Order ID</th>
                                    <th className="px-6 py-4">Customer</th>
                                    <th className="px-6 py-4">Drink</th>
                                    <th className="px-6 py-4">Score</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Barista</th>
                                    <th className="px-6 py-4">Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence mode="popLayout">
                                    {filteredOrders.map((order) => (
                                        <motion.tr
                                            key={order.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.98 }}
                                            className="group hover:bg-white/[0.02] transition-colors"
                                        >
                                            <td className="px-6 py-4 first:rounded-l-2xl last:rounded-r-2xl bg-slate-900/40 border-y border-white/5 border-l">
                                                <span className="text-lg font-black text-white font-display">#{order.id}</span>
                                            </td>
                                            <td className="px-6 py-4 bg-slate-900/40 border-y border-white/5">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${order.gold ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-800 text-slate-500'}`}>
                                                        <User className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-white leading-none mb-1">{order.customerName || 'Anonymous'}</div>
                                                        {order.gold && <span className="text-[9px] font-black text-amber-500 uppercase tracking-tighter">Gold Member</span>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 bg-slate-900/40 border-y border-white/5">
                                                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">{order.drinkType}</span>
                                            </td>
                                            <td className="px-6 py-4 bg-slate-900/40 border-y border-white/5">
                                                <span className="text-sm font-black text-amber-500/80 font-display">
                                                    {order.priorityScore?.toFixed(1) || '0.0'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 bg-slate-900/40 border-y border-white/5">
                                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(order.status)}`}>
                                                    {formatStatus(order.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 bg-slate-900/40 border-y border-white/5">
                                                <span className="text-xs font-bold text-slate-400">
                                                    {order.assignedBaristaId ? `Barista #${order.assignedBaristaId}` : '—'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 first:rounded-l-2xl last:rounded-r-2xl bg-slate-900/40 border-y border-white/5 border-r">
                                                <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {new Date(order.arrivalTime).toLocaleTimeString()}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>

                        {filteredOrders.length === 0 && !loading && (
                            <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-white/5">
                                <Search className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                                <h3 className="text-lg font-bold text-slate-700">No matching orders found</h3>
                                <p className="text-sm text-slate-800">Try adjusting your search or filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
