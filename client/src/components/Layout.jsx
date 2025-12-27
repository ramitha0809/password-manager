import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Shield, LayoutDashboard, Settings, LogOut, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
      ${isActive
                ? 'bg-primary-500/10 text-primary-400 font-medium'
                : 'text-gray-400 hover:bg-dark-700/50 hover:text-gray-200'
            }
    `}
    >
        <Icon size={20} className="group-hover:scale-110 transition-transform" />
        <span>{label}</span>
    </NavLink>
);

const Layout = () => {
    return (
        <div className="flex min-h-screen bg-dark-900 text-white overflow-hidden">
            {/* Sidebar - Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-dark-800/40 backdrop-blur-xl border-r border-white/5 h-screen sticky top-0">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl shadow-lg shadow-primary-500/20">
                            <Shield size={24} className="text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            SecureVault
                        </span>
                    </div>

                    <nav className="space-y-2 flex-1">
                        <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
                        <SidebarItem to="/generator" icon={KeyRound} label="Generator" />
                        <SidebarItem to="/settings" icon={Settings} label="Settings" />
                    </nav>

                    <div className="mt-auto pt-6 border-t border-white/5">
                        <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl w-full transition-all">
                            <LogOut size={20} />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto h-screen relative">
                {/* Decorative Background Blobs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-blob" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
                </div>

                <div className="max-w-7xl mx-auto p-4 md:p-8 pb-24 md:pb-8">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Bottom Bar */}
            <motion.nav
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-800/90 backdrop-blur-xl border-t border-white/5 p-4 z-50 flex justify-around"
            >
                <NavLink to="/" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-primary-400 bg-primary-500/10' : 'text-gray-400'}`}>
                    <LayoutDashboard size={24} />
                </NavLink>
                <NavLink to="/settings" className={({ isActive }) => `p-2 rounded-lg ${isActive ? 'text-primary-400 bg-primary-500/10' : 'text-gray-400'}`}>
                    <Settings size={24} />
                </NavLink>
            </motion.nav>
        </div>
    );
};

export default Layout;
