import React, { useState } from 'react';
import { X, Lock, User, Globe } from 'lucide-react';
import { addPassword } from '../api';
import { motion, AnimatePresence } from 'framer-motion';

const AddServiceForm = ({ isOpen, onClose, onAdd }) => {
    const [form, setForm] = useState({ serviceName: '', username: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await addPassword(form);
            onAdd(res.data);
            setForm({ serviceName: '', username: '', password: '' });
            onClose();
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.message || err.message || 'Failed to add service';
            alert(`Error: ${errorMessage}`);
        }
        setLoading(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-dark-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="glass-panel rounded-2xl p-8 w-full max-w-md relative overflow-hidden"
                    >
                        {/* Decorative blob */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10">
                            <X size={24} />
                        </button>

                        <h2 className="text-2xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">New Item</h2>
                        <p className="text-gray-400 text-sm mb-6">Store secure credentials in your vault</p>

                        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Service Name</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="text"
                                        value={form.serviceName}
                                        onChange={e => setForm({ ...form, serviceName: e.target.value })}
                                        className="w-full glass-input pl-10 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-primary-500 transition-all"
                                        placeholder="e.g. Netflix"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Username</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="text"
                                        value={form.username}
                                        onChange={e => setForm({ ...form, username: e.target.value })}
                                        className="w-full glass-input pl-10 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-primary-500 transition-all"
                                        placeholder="user@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="password"
                                        value={form.password}
                                        onChange={e => setForm({ ...form, password: e.target.value })}
                                        className="w-full glass-input pl-10 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-primary-500 transition-all"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 px-4 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-bold rounded-xl shadow-lg shadow-primary-500/25 transition-all duration-300 disabled:opacity-50 mt-2"
                            >
                                {loading ? 'Encrypting & Saving...' : 'Save to Vault'}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AddServiceForm;
