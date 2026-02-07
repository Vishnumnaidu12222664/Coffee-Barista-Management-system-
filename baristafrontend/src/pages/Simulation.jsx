import React, { useState, useEffect } from 'react';
import { fetchTestCases, fetchComplaints } from '../api/api';
import NavBar from '../components/NavBar';
import { BarChart3, TrendingUp, Play, Eye, RotateCcw, MessageSquare, AlertCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Simulation = () => {
    const [testCases, setTestCases] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasRun, setHasRun] = useState(false);

    useEffect(() => {
        const loadComplaints = async () => {
            try {
                const data = await fetchComplaints();
                setComplaints(data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
            } catch (error) {
                console.error('Error fetching complaints:', error);
            }
        };

        loadComplaints();
        const interval = setInterval(loadComplaints, 10000); // Refresh every 10s
        return () => clearInterval(interval);
    }, []);

    const handleRunSimulation = async () => {
        setLoading(true);
        try {
            const data = await fetchTestCases();
            setTestCases(data);
            setHasRun(true);
        } catch (error) {
            console.error('Error running simulation:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-[1920px] mx-auto space-y-8">
                <NavBar />

                {/* Simulation Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
                    <div>
                        <h2 className="text-4xl font-black text-white font-display leading-tight mb-2">
                            Real-Data Analysis
                        </h2>
                        <p className="text-slate-500 font-medium">
                            Comparing FIFO vs Optimized wait times for your last 10 manual orders.
                        </p>
                    </div>
                    <button
                        onClick={handleRunSimulation}
                        disabled={loading}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <RotateCcw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                        Run Simulation
                    </button>
                </div>

                {/* Results Table */}
                <div className="glass-card overflow-hidden">
                    <div className="p-6 border-b border-white/5 bg-slate-900/50">
                        <h3 className="text-lg font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                            Test case results
                        </h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-950/50">
                                <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5">
                                    <th className="px-6 py-4">Test Case ID</th>
                                    <th className="px-6 py-4">Orders Count</th>
                                    <th className="px-6 py-4">FIFO Wait Time</th>
                                    <th className="px-6 py-4">Optimized Wait Time</th>
                                    <th className="px-6 py-4">Improvement %</th>
                                    <th className="px-6 py-4 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence>
                                    {testCases.map((test) => (
                                        <motion.tr
                                            key={test.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <td className="px-6 py-5">
                                                <span className="text-sm font-black text-white">{test.id}</span>
                                            </td>
                                            <td className="px-6 py-5 text-sm font-bold text-slate-400">
                                                {test.totalOrders}
                                            </td>
                                            <td className="px-6 py-5 text-sm font-bold text-slate-400">
                                                {Math.round(test.fifoWaitTime)} min
                                            </td>
                                            <td className="px-6 py-5 text-sm font-bold text-slate-400">
                                                {Math.round(test.optimizedWaitTime)} min
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-sm font-black text-emerald-400 flex items-center gap-2">
                                                    {test.improvement.toFixed(1)}%
                                                    <TrendingUp className="w-4 h-4" />
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-center">
                                                <button className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-black uppercase rounded-lg transition-all">
                                                    View
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>

                        {!hasRun && !loading && (
                            <div className="p-20 text-center">
                                <div className="inline-flex p-6 bg-slate-900 rounded-3xl mb-6">
                                    <BarChart3 className="w-12 h-12 text-slate-700" />
                                </div>
                                <h4 className="text-xl font-black text-slate-300 mb-2">Ready to Run Comparison</h4>
                                <p className="text-slate-500 max-w-sm mx-auto">Click "Run Simulation" above to start the 100 test case performance analysis.</p>
                            </div>
                        )}

                        {loading && (
                            <div className="p-20 text-center">
                                <RotateCcw className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
                                <p className="text-slate-400 font-black uppercase tracking-widest animate-pulse">Running algorithm tests...</p>
                            </div>
                        )}
                    </div>
                </div>
                {/* Complaints Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-card p-6 border-rose-500/10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-rose-500/20 rounded-lg">
                                <AlertCircle className="w-5 h-5 text-rose-500" />
                            </div>
                            <h3 className="text-xl font-black text-white font-display uppercase italic tracking-wider">
                                Manager Alerts
                            </h3>
                        </div>

                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            <AnimatePresence>
                                {complaints.length > 0 ? (
                                    complaints.map((c, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="p-4 bg-slate-900/50 border border-white/5 rounded-xl space-y-2"
                                        >
                                            <div className="flex justify-between items-start">
                                                <div className="text-[10px] font-black text-rose-500 uppercase tracking-widest bg-rose-500/10 px-2 py-0.5 rounded">
                                                    Compliance Breach
                                                </div>
                                                <div className="text-[9px] font-bold text-slate-600 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {new Date(c.timestamp).toLocaleTimeString()}
                                                </div>
                                            </div>
                                            <div className="text-sm font-bold text-white">
                                                Customer: <span className="text-slate-400">{c.customerName}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 leading-relaxed italic border-l-2 border-rose-500/30 pl-3 py-1">
                                                "{c.complaintText}"
                                            </p>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="py-20 text-center opacity-20">
                                        <MessageSquare className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                                        <p className="text-xs font-black uppercase tracking-widest text-slate-500">No active alerts</p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="glass-card p-8 relative overflow-hidden bg-emerald-500/[0.02] border-emerald-500/10 flex flex-col justify-center">
                        <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 transform translate-x-1/4 -translate-y-1/4">
                            <TrendingUp className="w-64 h-64 text-emerald-500" />
                        </div>
                        <div className="relative z-10">
                            <h4 className="text-2xl font-black text-emerald-400 font-display uppercase italic mb-4">
                                Compliance Policy
                            </h4>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5" />
                                    <p className="text-sm text-slate-400 font-medium">
                                        <span className="text-white font-bold">New Customers:</span> Order abandonment threshold set at <span className="text-orange-500 font-black">8 minutes</span>.
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5" />
                                    <p className="text-sm text-slate-400 font-medium">
                                        <span className="text-white font-bold">Regular Customers:</span> Extended tolerance of <span className="text-sky-500 font-black">10 minutes</span>, automated complaint filing triggered thereafter.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Simulation;
