import React, { useState, useEffect } from 'react';
import { Activity, BarChart3, RotateCcw, ThumbsUp, Users, Coffee, Timer, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchTestCases, fetchSummary } from '../api/api';
import NavBar from '../components/NavBar';

const SimulationDashboard = () => {
    const [testCases, setTestCases] = useState([]);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [tcData, summaryData] = await Promise.all([
                fetchTestCases(),
                fetchSummary()
            ]);
            setTestCases(tcData);
            setSummary(summaryData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const formatWaitTime = (minutes) => {
        const mins = Math.floor(minutes);
        const secs = Math.round((minutes - mins) * 60);
        return `${mins}m ${secs}s`;
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-[1920px] mx-auto space-y-8">
                <NavBar />

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-4xl font-black text-white font-display leading-tight flex items-center gap-4">
                            <Activity className="w-10 h-10 text-amber-500" />
                            Simulation Analytics
                        </h2>
                        <p className="text-slate-500 font-medium mt-1">
                            10 simulated test cases with per-barista performance breakdown
                        </p>
                    </div>
                    <button
                        onClick={fetchData}
                        disabled={loading}
                        className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 transition-all active:scale-95 shadow-xl shadow-amber-500/10"
                    >
                        {loading ? <RotateCcw className="w-4 h-4 animate-spin" /> : <RotateCcw className="w-4 h-4" />}
                        Regenerate Tests
                    </button>
                </div>

                {/* Test Cases Table */}
                <div className="glass-card p-0 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 border-b border-white/5">
                            <tr>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">Test Case</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">Orders</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">Avg Wait</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">B1</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">B2</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">B3</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">Complaints</th>
                                <th className="px-6 py-4 text-xs font-black uppercase text-slate-500 tracking-widest">Timeout %</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {testCases.map((tc, index) => (
                                <motion.tr
                                    key={tc.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-white/[0.02] transition-colors"
                                >
                                    <td className="px-6 py-4 text-sm font-bold text-white flex items-center gap-2">
                                        #{tc.id}
                                        {tc.complaints === 0 && <ThumbsUp className="w-4 h-4 text-emerald-400" />}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{tc.totalOrders}</td>
                                    <td className="px-6 py-4 text-sm font-mono text-amber-400">{formatWaitTime(tc.avgWaitTime)}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{tc.b1Orders}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{tc.b2Orders}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{tc.b3Orders}</td>
                                    <td className={`px-6 py-4 text-sm font-bold ${tc.complaints > 0 ? 'text-rose-400' : 'text-slate-500'}`}>{tc.complaints}</td>
                                    <td className="px-6 py-4 text-sm text-slate-400">{tc.timeoutPercent.toFixed(1)}%</td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Overall Summary */}
                {summary && (
                    <div className="glass-card p-8">
                        <h3 className="text-lg font-black text-white font-display uppercase tracking-widest flex items-center gap-3 mb-8">
                            <BarChart3 className="w-5 h-5 text-amber-500" />
                            Overall Summary
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
                            <SummaryCard label="Total Test Cases" value={summary.totalTestCases} icon={<Activity className="w-5 h-5" />} />
                            <SummaryCard label="Total Orders" value={summary.totalOrders} icon={<Coffee className="w-5 h-5" />} />
                            <SummaryCard label="Avg Wait Time" value={formatWaitTime(summary.avgWaitTime)} highlight={summary.avgWaitTime > 4} icon={<Timer className="w-5 h-5" />} sublabel="Target: <4 min" />
                            <SummaryCard label="Total Abandoned" value={summary.totalAbandoned} icon={<Users className="w-5 h-5" />} />
                            <SummaryCard label="Total Complaints" value={summary.totalComplaints} icon={<AlertTriangle className="w-5 h-5" />} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="glass-card p-6">
                                <div className="text-xs font-black uppercase text-slate-500 tracking-widest mb-2">Avg Abandon Rate</div>
                                <div className={`text-3xl font-black ${summary.abandonRate > 3 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                    {summary.abandonRate.toFixed(2)}%
                                </div>
                                <div className="text-[10px] text-slate-600 mt-1">Target: &lt;3%</div>
                            </div>

                            <div className="glass-card p-6">
                                <div className="text-xs font-black uppercase text-slate-500 tracking-widest mb-4">Barista Workload Distribution</div>
                                <div className="space-y-3">
                                    <WorkloadBar label="Barista 1" value={summary.b1Total} total={summary.totalOrders} />
                                    <WorkloadBar label="Barista 2" value={summary.b2Total} total={summary.totalOrders} />
                                    <WorkloadBar label="Barista 3" value={summary.b3Total} total={summary.totalOrders} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const SummaryCard = ({ label, value, icon, highlight = false, sublabel = "" }) => (
    <div className={`p-4 rounded-xl ${highlight ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-slate-900/50 border border-white/5'}`}>
        <div className="flex items-center gap-2 text-slate-500 mb-2">
            {icon}
            <span className="text-xs font-black uppercase tracking-widest">{label}</span>
        </div>
        <div className={`text-2xl font-black ${highlight ? 'text-amber-400' : 'text-white'}`}>{value}</div>
        {sublabel && <div className="text-[10px] text-slate-600 mt-1">{sublabel}</div>}
    </div>
);

const WorkloadBar = ({ label, value, total }) => {
    const percent = total > 0 ? (value / total) * 100 : 0;
    return (
        <div className="flex items-center gap-4">
            <div className="w-20 text-xs font-bold text-slate-400">{label}</div>
            <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500"
                    style={{ width: `${percent}%` }}
                />
            </div>
            <div className="w-24 text-right text-xs font-bold text-slate-300">{value} orders</div>
        </div>
    );
};

export default SimulationDashboard;
