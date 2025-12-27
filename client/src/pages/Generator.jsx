import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Copy, Check, ShieldCheck } from 'lucide-react';

const Generator = () => {
    const [password, setPassword] = useState('');
    const [length, setLength] = useState(16);
    const [options, setOptions] = useState({
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: true,
    });
    const [copied, setCopied] = useState(false);
    const [strength, setStrength] = useState('Weak');

    const generatePassword = () => {
        let charset = '';
        if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (options.numbers) charset += '0123456789';
        if (options.symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

        if (charset === '') {
            setPassword('');
            return;
        }

        let newPassword = '';
        for (let i = 0, n = charset.length; i < length; ++i) {
            newPassword += charset.charAt(Math.floor(Math.random() * n));
        }
        setPassword(newPassword);
        calculateStrength(newPassword);
    };

    const calculateStrength = (pass) => {
        if (pass.length < 8) return setStrength('Weak');
        if (pass.length < 12) return setStrength('Medium');
        setStrength('Strong');
    };

    useEffect(() => {
        generatePassword();
    }, [length, options]);

    const handleCopy = () => {
        if (password) {
            navigator.clipboard.writeText(password);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const toggleOption = (key) => {
        setOptions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Password Generator</h1>
                <p className="text-gray-400">Create strong, secure passwords instantly</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Output Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-8 rounded-2xl flex flex-col justify-center items-center text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                        <ShieldCheck size={120} className="text-primary-500/10" />
                    </div>

                    <div className="mb-2 text-sm uppercase tracking-widest text-gray-500 font-semibold">{strength} Password</div>

                    <div className="w-full bg-dark-900/50 rounded-xl p-6 mb-6 border border-white/5 break-all relative group">
                        <span className="text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                            {password || 'Select options'}
                        </span>
                    </div>

                    <div className="flex gap-4 w-full">
                        <button
                            onClick={generatePassword}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-dark-700 hover:bg-dark-600 rounded-xl font-medium transition-colors"
                        >
                            <RefreshCw size={20} />
                            Generate
                        </button>
                        <button
                            onClick={handleCopy}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium shadow-lg shadow-primary-500/20 transition-all"
                        >
                            {copied ? <Check size={20} /> : <Copy size={20} />}
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </motion.div>

                {/* Controls Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-8 rounded-2xl"
                >
                    <h3 className="text-xl font-bold mb-6">Configuration</h3>

                    <div className="mb-8">
                        <div className="flex justify-between mb-2">
                            <label className="text-gray-400">Password Length</label>
                            <span className="text-primary-400 font-mono text-xl">{length}</span>
                        </div>
                        <input
                            type="range"
                            min="6"
                            max="64"
                            value={length}
                            onChange={(e) => setLength(parseInt(e.target.value))}
                            className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
                        />
                    </div>

                    <div className="space-y-4">
                        {Object.keys(options).map(key => (
                            <div
                                key={key}
                                onClick={() => toggleOption(key)}
                                className="flex items-center justify-between p-4 rounded-xl bg-dark-900/30 border border-white/5 hover:border-primary-500/50 cursor-pointer transition-all"
                            >
                                <span className="capitalize text-gray-200">{key}</span>
                                <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${options[key] ? 'bg-primary-500 border-primary-500' : 'border-gray-600'}`}>
                                    {options[key] && <Check size={14} className="text-white" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Generator;
