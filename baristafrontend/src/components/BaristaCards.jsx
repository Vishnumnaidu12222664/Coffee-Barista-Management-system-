import React from 'react';
import { User, Activity, Clock, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const BaristaCards = ({ baristas }) => {
    const getStatusStyles = (status) => {
        switch (status) {
            case 'BUSY':
                return {
                    bg: 'bg-rose-500/10',
                    border: 'border-rose-500/30',
                    text: 'text-rose-400',
                    glow: 'shadow-rose-500/20'
                };
            case 'FREE':
                return {
                    bg: 'bg-emerald-500/10',
                    border: 'border-emerald-500/30',
                    text: 'text-emerald-400',
                    glow: 'shadow-emerald-500/20'
                };
            default:
                return {
                    bg: 'bg-slate-500/10',
                    border: 'border-slate-500/30',
                    text: 'text-slate-400',
                    glow: ''
                };
        }
    };

    const formatBusyUntil = (busyUntil) => {
        if (!busyUntil) return 'Awaiting...';
        const date = new Date(busyUntil);
        return date.toLocaleTimeString('en-US', {
            hour12: true,
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="glass-card p-6">
            <h2 className="text-xl font-black mb-6 text-slate-100 flex items-center gap-3 font-display uppercase tracking-tight">
                <User className="w-6 h-6 text-amber-500" />
                Barista Monitor
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {baristas && baristas.length > 0 ? (
                    baristas.map((barista, index) => {
                        const style = getStatusStyles(barista.status);
                        return (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                key={barista.id}
                                className={`relative group overflow-hidden glass-card p-5 border-2 ${style.border} ${style.glow} hover:bg-slate-800/40`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Barista</span>
                                        <span className="text-2xl font-black text-white font-display">#{barista.id}</span>
                                    </div>
                                    <div className={`p-2 rounded-xl ${style.bg} ${style.text}`}>
                                        {barista.status === 'BUSY' ? <Activity className="w-5 h-5 animate-pulse" /> : <User className="w-5 h-5" />}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                                            <Activity className="w-3 h-3" />
                                            <span>STATUS</span>
                                        </div>
                                        <span className={`text-xs font-black uppercase tracking-wider ${style.text}`}>
                                            {barista.status || 'OFFLINE'}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                                            <Clock className="w-3 h-3" />
                                            <span>BUSY UNTIL</span>
                                        </div>
                                        <span className="text-xs font-mono text-slate-200">
                                            {formatBusyUntil(barista.busyUntil)}
                                        </span>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-slate-800/50">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Daily Load</span>
                                            <span className="text-xs font-bold text-white">{barista.workload ?? 0}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min((barista.workload ?? 0) * 10, 100)}%` }}
                                                className={`h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-12 text-slate-500 opacity-50">
                        <Activity className="w-12 h-12 mb-4" />
                        <p className="font-medium italic">No active baristas detected</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BaristaCards;
