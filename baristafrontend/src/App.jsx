import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Simulation from './pages/Simulation';
import SimulationDashboard from './pages/SimulationDashboard';
import { Coffee } from 'lucide-react';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="glass-nav px-6 py-4 flex items-center justify-between mx-auto max-w-[1920px]">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-amber-500/10 rounded-lg border border-amber-500/20 group-hover:bg-amber-500/20 transition-colors">
                <Coffee className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-lg font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 font-display">
                BARISTA
              </span>
            </Link>

            <div className="flex items-center gap-6">
              <Link to="/" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Home</Link>
              <Link to="/dashboard" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Dashboard</Link>
              <Link to="/orders" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Orders</Link>
              <Link to="/simulation" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Sim History</Link>
              <Link to="/analytics" className="text-sm font-bold text-amber-500 hover:text-amber-400 transition-colors">Analytics</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="text-[10px] font-black tracking-widest text-slate-500 uppercase">Automated Queue v1.0</div>
          </div>
        </nav>

        <main className="mx-auto max-w-[1920px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/simulation" element={<Simulation />} />
            <Route path="/analytics" element={<SimulationDashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

