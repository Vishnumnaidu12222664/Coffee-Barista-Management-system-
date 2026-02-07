import React, { useState, useEffect } from 'react';
import OrderBoard from '../components/OrderBoard';
import MetricsPanel from '../components/MetricsPanel';
import BaristaCards from '../components/BaristaCards';
import NavBar from '../components/NavBar';
import AddOrderForm from '../components/AddOrderForm';
import { AlertCircle } from 'lucide-react';
import {
    fetchMetrics,
    fetchBaristas,
    fetchWaitingOrders,
    fetchServingOrders,
    fetchAllCustomers,
} from '../api/api';

const Dashboard = () => {
    const [metrics, setMetrics] = useState(null);
    const [baristas, setBaristas] = useState([]);
    const [waitingOrders, setWaitingOrders] = useState([]);
    const [servingOrders, setServingOrders] = useState([]);
    const [allOrders, setAllOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    const fetchAllData = async () => {
        try {
            setError(null);
            const [baristasData, waitingData, servingData, customersData] =
                await Promise.all([
                    fetchBaristas(),
                    fetchWaitingOrders(),
                    fetchServingOrders(),
                    fetchAllCustomers(),
                ]);

            setBaristas(baristasData);
            setWaitingOrders(waitingData);
            setServingOrders(servingData);
            setAllOrders(customersData);
            setLastUpdated(new Date());
            setLoading(false);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError('Failed to fetch data. Please ensure the backend is running.');
            setLoading(false);
        }
    };

    useEffect(() => {
        // Initial fetch
        fetchAllData();

        // Set up auto-refresh every 5 seconds
        const interval = setInterval(() => {
            fetchAllData();
        }, 5000);

        // Cleanup interval on component unmount
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
                <div className="text-6xl mb-4 animate-bounce">☕</div>
                <div className="text-xl text-slate-400 font-bold uppercase tracking-widest animate-pulse">
                    Waking up the Baristas...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <div className="p-8 bg-rose-500/10 border border-rose-500/20 rounded-3xl max-w-md">
                    <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-black text-white mb-2 font-display uppercase italic">System Error</h2>
                    <p className="text-slate-400 mb-6 font-medium leading-relaxed">{error}</p>
                    <button
                        onClick={() => { setLoading(true); fetchAllData(); }}
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-xl transition-all active:scale-95"
                    >
                        Retry Connection
                    </button>
                    <div className="mt-4 text-xs text-slate-600">
                        Check backend at http://localhost:8080/api/metrics/today
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-[1920px] mx-auto space-y-6">
                <NavBar lastUpdated={lastUpdated} error={error} />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Sidebar (Add Order) */}
                    <div className="md:col-span-1 space-y-6">
                        <AddOrderForm onOrderAdded={fetchAllData} />
                    </div>

                    {/* Main column */}
                    <div className="md:col-span-3 space-y-6">
                        <OrderBoard
                            servingOrders={servingOrders}
                            waitingOrders={waitingOrders}
                            allOrders={allOrders}
                        />

                        <BaristaCards baristas={baristas} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
