import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full glass-card p-12 text-center relative overflow-hidden"
      >
        {/* Abstract background glows */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="inline-flex p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 mb-8"
        >
          <Coffee className="w-12 h-12 text-amber-500" />
        </motion.div>

        <h2 className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 font-display tracking-tight leading-tight">
          Coffee Shop <br /> Smart Queue Admin
        </h2>

        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto font-medium">
          A premium, real-time administrative dashboard designed for the modern barista.
          Manage your workflow with precision and intelligence.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 text-left">
          <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
            <Zap className="w-5 h-5 text-amber-400 mb-2" />
            <h4 className="text-white font-bold mb-1">Real-time</h4>
            <p className="text-slate-500 text-xs">Instant updates for orders and barista status.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
            <Shield className="w-5 h-5 text-emerald-400 mb-2" />
            <h4 className="text-white font-bold mb-1">Reliable</h4>
            <p className="text-slate-500 text-xs">Built for high-pressure peak hour environments.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-slate-900 transition-all duration-200 bg-amber-500 font-display rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 hover:bg-amber-400 active:scale-95"
          >
            Open Dashboard
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
