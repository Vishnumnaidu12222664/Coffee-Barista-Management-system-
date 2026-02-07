import React, { useState } from 'react';
import { Plus, Coffee, Star, Loader2, User, CheckCircle2 } from 'lucide-react';
import { addCustomer } from '../api/api';

const AddOrderForm = ({ onOrderAdded }) => {
    const [customerName, setCustomerName] = useState('');
    const [drinkType, setDrinkType] = useState('LATTE');
    const [isGold, setIsGold] = useState(false);
    const [isRegular, setIsRegular] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const drinkTypes = [
        'ESPRESSO',
        'AMERICANO',
        'LATTE',
        'CAPPUCCINO',
        'COLD_BREW',
        'SPECIALTY'
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!customerName.trim()) {
            setMessage({ type: 'error', text: 'Please enter a customer name.' });
            return;
        }
        setIsSubmitting(true);
        setMessage({ type: '', text: '' });

        try {
            await addCustomer({
                customerName: customerName,
                drinkType: drinkType,
                gold: isGold,
                regular: isRegular
            });

            setMessage({ type: 'success', text: 'Order added successfully!' });
            setCustomerName('');
            setDrinkType('LATTE');
            setIsGold(false);
            setIsRegular(false);

            // Refresh dashboard data
            if (onOrderAdded) {
                onOrderAdded();
            }

            // Clear success message after 3 seconds
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to add order. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Coffee size={120} />
            </div>

            <div className="flex items-center gap-3 mb-6 relative">
                <div className="p-2 bg-amber-500/20 rounded-lg">
                    <Plus className="w-5 h-5 text-amber-500" />
                </div>
                <h2 className="text-xl font-bold text-white font-display uppercase tracking-tight">
                    Add New Order
                </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative">
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                        <User className="w-3 h-3" /> Customer Name
                    </label>
                    <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter name..."
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all font-bold"
                        disabled={isSubmitting}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                        <Coffee className="w-3 h-3" /> Drink Type
                    </label>
                    <select
                        value={drinkType}
                        onChange={(e) => setDrinkType(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all appearance-none cursor-pointer"
                        disabled={isSubmitting}
                    >
                        {drinkTypes.map(type => (
                            <option key={type} value={type} className="bg-slate-900">
                                {type.replace('_', ' ')}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors cursor-pointer group/gold"
                    onClick={() => !isSubmitting && setIsGold(!isGold)}>
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-md transition-colors ${isGold ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-800 text-slate-500'}`}>
                            <Star className={`w-4 h-4 ${isGold ? 'fill-amber-500' : ''}`} />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">Gold Customer</div>
                            <div className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Premium priority queuing</div>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${isGold ? 'bg-amber-500' : 'bg-slate-700'}`}>
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${isGold ? 'right-1' : 'left-1'}`} />
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors cursor-pointer group/regular"
                    onClick={() => !isSubmitting && setIsRegular(!isRegular)}>
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-md transition-colors ${isRegular ? 'bg-sky-500/20 text-sky-500' : 'bg-slate-800 text-slate-500'}`}>
                            <CheckCircle2 className={`w-4 h-4 ${isRegular ? 'fill-sky-500/20' : ''}`} />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">Regular Customer</div>
                            <div className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Extended wait tolerance</div>
                        </div>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${isRegular ? 'bg-sky-500' : 'bg-slate-700'}`}>
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${isRegular ? 'right-1' : 'left-1'}`} />
                    </div>
                </div>

                {message.text && (
                    <div className={`text-xs font-bold px-4 py-2 rounded-lg animate-in fade-in slide-in-from-top-2 ${message.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                        {message.text}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group/btn active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                    {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <>
                            <span>Place Order</span>
                            <Plus className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default AddOrderForm;
