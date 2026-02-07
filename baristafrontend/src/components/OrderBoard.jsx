import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Coffee, Flame, Clock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OrderBoard = ({ servingOrders, waitingOrders, allOrders = [] }) => {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const calculateWaitTime = (arrivalTime) => {
        if (!arrivalTime) return '0s';
        const start = new Date(arrivalTime);
        const diff = Math.floor((now - start) / 1000);
        const mins = Math.floor(diff / 60);
        const secs = diff % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const doneOrders = allOrders
        .filter(o => o.status === 'DONE')
        .sort((a, b) => new Date(b.arrivalTime) - new Date(a.arrivalTime))
        .slice(0, 5);

    return (
        <div className="glass-card p-6 overflow-hidden space-y-12">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-100 flex items-center gap-3 font-display uppercase tracking-tight">
                    <ShoppingBag className="w-7 h-7 text-amber-500" />
                    Live Order Board
                </h2>
            </div>

            {/* Now Serving Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2 font-display uppercase tracking-widest">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        Now Preparing
                    </h3>
                    <div className="h-px flex-1 bg-slate-800/50 ml-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {servingOrders && servingOrders.length > 0 ? (
                            servingOrders.map((order) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, x: -20 }}
                                    key={order.id}
                                    className="relative group"
                                >
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                                    <div className="relative bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <div className="text-4xl font-black text-white font-display">
                                                    #{order.id}
                                                </div>
                                                <div className="text-sm font-bold text-emerald-400 truncate mt-1">
                                                    {order.customerName || 'Anonymous'}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <div className="p-2 bg-emerald-500/10 rounded-lg">
                                                    <Coffee className="w-6 h-6 text-emerald-400" />
                                                </div>
                                                <div className="text-[10px] font-black text-emerald-400/60 bg-emerald-400/5 px-2 py-0.5 rounded border border-emerald-400/10">
                                                    SCORE: {order.priorityScore?.toFixed(1) || '0.0'}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-slate-200 font-bold">
                                                <span className="text-lg">{order.drinkType || 'Standard Brew'}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-800/50 p-2 rounded-lg">
                                                <div className="flex items-center gap-1.5">
                                                    <User className="w-3.5 h-3.5" />
                                                    <span>Barista #{order.assignedBaristaId || '?'}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Flame className="w-3.5 h-3.5 animate-pulse text-orange-500" />
                                                    <span>Preparing</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full flex flex-col items-center justify-center py-10 px-4 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500"
                            >
                                <Coffee className="w-10 h-10 mb-3 opacity-20" />
                                <p className="text-md font-medium">No orders in preparation</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Queue List Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2 font-display uppercase tracking-widest">
                        <Clock className="w-5 h-5" />
                        Queue List
                    </h3>
                    <div className="h-px flex-1 bg-slate-800/50 ml-4"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    <AnimatePresence mode="popLayout">
                        {waitingOrders && waitingOrders.length > 0 ? (
                            waitingOrders.map((order) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    key={order.id}
                                    className={`relative group glass-card p-4 transition-all duration-300 hover:scale-[1.02] ${order.gold
                                        ? 'border-amber-500/50 bg-amber-500/5'
                                        : 'border-slate-800 hover:border-amber-500/30'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className={`text-xl font-black font-display ${order.gold ? 'text-amber-400' : 'text-slate-200'}`}>
                                            #{order.id}
                                        </span>
                                        <div className="flex flex-col items-end gap-1">
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                                                <Clock className="w-3 h-3 text-slate-600" />
                                                {calculateWaitTime(order.arrivalTime)}
                                            </div>
                                            <div className="text-[9px] font-black text-amber-500/70">
                                                SCORE: {order.priorityScore?.toFixed(1) || '0.0'}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm font-bold text-slate-100 truncate">
                                        {order.customerName || 'Customer'}
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                                            {order.drinkType}
                                        </div>
                                        {order.gold && <Star className="w-3 h-3 text-amber-500 fill-amber-500" />}
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-8 text-center text-slate-600 font-medium italic">
                                Queue is empty
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Completed Orders Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-400 flex items-center gap-2 font-display uppercase tracking-widest">
                        <CheckCircle className="w-5 h-5" />
                        Recently Served
                    </h3>
                    <div className="h-px flex-1 bg-slate-800/50 ml-4"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {doneOrders.map((order) => (
                        <div key={order.id} className="glass-card p-4 border-slate-800 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-lg font-black text-slate-400">#{order.id}</span>
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                            </div>
                            <div className="text-sm font-bold text-slate-300 truncate">{order.customerName}</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">Served by #{order.assignedBaristaId}</div>
                        </div>
                    ))}
                    {doneOrders.length === 0 && (
                        <div className="col-span-full py-4 text-center text-slate-700 text-sm italic">No completed orders yet</div>
                    )}
                </div>
            </div>
        </div>
    );
};

const Star = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
);

export default OrderBoard;
