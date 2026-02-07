import { Timer, Clock, AlertTriangle, Hourglass, BarChart3, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { resetMetrics } from '../api/api';

const MetricsPanel = ({ metrics, onReset }) => {
    const handleReset = async () => {
        if (window.confirm('Reset all metrics and clear order history for the demo?')) {
            try {
                await resetMetrics();
                if (onReset) onReset();
            } catch (error) {
                alert('Failed to reset metrics');
            }
        }
    };

    const metricCards = [
        {
            label: 'Avg Wait',
            value: metrics?.avgWait != null ? `${metrics.avgWait.toFixed(1)}m` : 'N/A',
            icon: Timer,
            color: 'from-cyan-500/20 to-cyan-600/10',
            textColor: 'text-cyan-400',
            borderColor: 'border-cyan-500/20'
        },
        {
            label: 'Max Wait',
            value: metrics?.maxWait != null ? `${metrics.maxWait.toFixed(1)}m` : 'N/A',
            icon: Clock,
            color: 'from-amber-500/20 to-amber-600/10',
            textColor: 'text-amber-400',
            borderColor: 'border-amber-500/20'
        },
        {
            label: 'Emergency',
            value: metrics?.emergencyFailures ?? 'N/A',
            icon: AlertTriangle,
            color: 'from-rose-500/20 to-rose-600/10',
            textColor: 'text-rose-400',
            borderColor: 'border-rose-500/20'
        },
        {
            label: 'Timeouts',
            value: metrics?.timeouts ?? 'N/A',
            icon: Hourglass,
            color: 'from-orange-500/20 to-orange-600/10',
            textColor: 'text-orange-400',
            borderColor: 'border-orange-500/20'
        },
        {
            label: 'Total Orders',
            value: metrics?.totalCustomers ?? 'N/A',
            icon: BarChart3,
            color: 'from-emerald-500/20 to-emerald-600/10',
            textColor: 'text-emerald-400',
            borderColor: 'border-emerald-500/20'
        },
    ];

    return (
        <div className="glass-card p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-slate-100 flex items-center gap-3 font-display uppercase tracking-tight">
                    <BarChart3 className="w-6 h-6 text-amber-500" />
                    Live Metrics
                </h2>
                <button
                    onClick={handleReset}
                    className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg border border-rose-500/20 transition-all active:scale-95 group/reset"
                    title="Reset Metrics for Demo"
                >
                    <RefreshCw className="w-4 h-4 group-hover/reset:rotate-180 transition-transform duration-500" />
                </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
                {metricCards.map((metric, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative overflow-hidden bg-gradient-to-br ${metric.color} ${metric.borderColor} border rounded-2xl p-4 group transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <metric.icon className={`w-5 h-5 ${metric.textColor} opacity-80`} />
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Real-time</span>
                        </div>
                        <div className={`text-3xl font-black ${metric.textColor} font-display mb-0.5 tracking-tight`}>
                            {metric.value}
                        </div>
                        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                            {metric.label}
                        </div>

                        {/* Decorative background element */}
                        <div className={`absolute -right-2 -bottom-2 opacity-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                            <metric.icon className="w-16 h-16" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MetricsPanel;
