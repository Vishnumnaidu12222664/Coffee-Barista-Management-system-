import React from 'react';
import { Coffee, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const NavBar = ({ lastUpdated, error }) => {
  return (
    <header className="w-full glass-card p-4 flex items-center justify-between overflow-hidden">
      <div className="flex items-center gap-4 relative">
        <motion.div
          initial={{ rotate: -20, scale: 0.8 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20"
        >
          <Coffee className="w-8 h-8 text-amber-500" />
        </motion.div>
        <div>
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 font-display">
            Barista Admin
          </h1>
          <div className="flex items-center gap-4 mt-1">
            <a href="/" className="text-[10px] font-bold text-slate-500 hover:text-amber-500 uppercase tracking-widest transition-colors">Home</a>
            <a href="/dashboard" className="text-[10px] font-bold text-slate-500 hover:text-amber-500 uppercase tracking-widest transition-colors">Dashboard</a>
            <a href="/orders" className="text-[10px] font-bold text-slate-500 hover:text-amber-500 uppercase tracking-widest transition-colors">Orders</a>
            <a href="/simulation" className="text-[10px] font-bold text-slate-500 hover:text-amber-500 uppercase tracking-widest transition-colors">Sim History</a>
            <a href="/analytics" className="text-[10px] font-bold text-amber-500 hover:text-amber-400 uppercase tracking-widest transition-colors">Analytics</a>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          {error ? (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Live System</span>
            </div>
          )}

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold">
              <RefreshCw className="w-3 h-3 animate-spin-slow" />
              <span>SYNCED</span>
            </div>
            {lastUpdated && (
              <div className="text-slate-300 text-xs font-mono">
                {lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default NavBar;
