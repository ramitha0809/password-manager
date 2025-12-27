import React, { useState } from 'react';
import { Eye, EyeOff, Trash2, Copy, Check, Lock, Globe } from 'lucide-react';
import { decryptPassword, deletePassword } from '../api';
import { motion } from 'framer-motion';

const ServiceCard = ({ service, onDelete }) => {
    const [decrypted, setDecrypted] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    // Generate a random-ish color based on name for the icon background
    const getInitialColor = (name) => {
        const colors = ['bg-pink-500', 'bg-purple-500', 'bg-indigo-500', 'bg-blue-500', 'bg-cyan-500'];
        const index = name.length % colors.length;
        return colors[index];
    };

    const handleReveal = async () => {
        if (decrypted) {
            setDecrypted(null);
            return;
        }
        setLoading(true);
        try {
            const res = await decryptPassword(service._id);
            setDecrypted(res.data.password);
        } catch (err) {
            alert('Failed to decrypt');
        }
        setLoading(false);
    };

    const handleCopy = () => {
        if (decrypted) {
            navigator.clipboard.writeText(decrypted);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Delete ${service.serviceName}?`)) {
            await deletePassword(service._id);
            onDelete(service._id);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            layout
            whileHover={{ y: -5 }}
            className="glass-panel p-6 rounded-2xl group relative overflow-hidden transition-all duration-300 hover:shadow-primary-500/10 hover:border-primary-500/30"
        >
            {/* Decorative gradient blob on hover */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button onClick={handleDelete} className="text-gray-400 hover:text-red-400 p-2 rounded-lg hover:bg-dark-800/50 transition-colors">
                    <Trash2 size={16} />
                </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl ${getInitialColor(service.serviceName)} flex items-center justify-center text-white shadow-lg`}>
                    <span className="text-xl font-bold">{service.serviceName.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white leading-tight">{service.serviceName}</h3>
                    <p className="text-gray-400 text-sm truncate max-w-[150px]">{service.username}</p>
                </div>
            </div>

            <div className="relative">
                <div className="glass-input rounded-xl p-3 flex items-center justify-between group/pass">
                    <div className="font-mono text-sm truncate mr-2 text-gray-300">
                        {loading ? (
                            <span className="animate-pulse text-primary-400">Decrypting...</span>
                        ) : decrypted ? (
                            <span className="text-white selection:bg-primary-500/30">{decrypted}</span>
                        ) : (
                            <span className="tracking-widest opacity-50">••••••••••••</span>
                        )}
                    </div>

                    <div className="flex gap-1">
                        {decrypted && (
                            <button
                                onClick={handleCopy}
                                className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                title="Copy Password"
                            >
                                {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                            </button>
                        )}
                        <button
                            onClick={handleReveal}
                            className={`p-1.5 hover:bg-white/10 rounded-lg transition-colors ${decrypted ? 'text-primary-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            {decrypted ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex gap-2 text-xs text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity delay-75">
                <span className="flex items-center gap-1"><Lock size={10} /> AES-256</span>
                <span className="flex items-center gap-1"><Globe size={10} /> Secure</span>
            </div>
        </motion.div>
    );
};

export default ServiceCard;
