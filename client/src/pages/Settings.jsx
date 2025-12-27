import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Bell, Lock } from 'lucide-react';

const SettingSection = ({ title, icon: Icon, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-2xl p-6 mb-6"
    >
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-dark-700/50 rounded-lg text-primary-400">
                <Icon size={20} />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        {children}
    </motion.div>
);

const Toggle = ({ label, enabled }) => (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 last:pb-0">
        <span className="text-gray-300">{label}</span>
        <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${enabled ? 'bg-primary-600' : 'bg-dark-700'}`}>
            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${enabled ? 'left-7' : 'left-1'}`} />
        </div>
    </div>
);

const Settings = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-gray-400 mb-8">Manage your preferences and security</p>

            <div className="max-w-3xl">
                <SettingSection title="Security" icon={Shield}>
                    <Toggle label="Auto-lock vault after 15 minutes" enabled={true} />
                    <Toggle label="Require biometrics for decryption" enabled={false} />
                    <Toggle label="Clear clipboard after 30 seconds" enabled={true} />
                </SettingSection>

                <SettingSection title="Notifications" icon={Bell}>
                    <Toggle label="Security alerts" enabled={true} />
                    <Toggle label="Weak password warnings" enabled={true} />
                </SettingSection>

                <SettingSection title="Account" icon={Lock}>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-300">Master Password</span>
                            <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">Change</button>
                        </div>
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-300">Export Vault</span>
                            <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">Download JSON</button>
                        </div>
                    </div>
                </SettingSection>
            </div>
        </div>
    );
};

export default Settings;
