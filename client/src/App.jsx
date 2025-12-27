import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { Plus, Shield, Search } from 'lucide-react';
import { getPasswords } from './api';
import ServiceCard from './components/ServiceCard';
import AddServiceForm from './components/AddServiceForm';
import Layout from './components/Layout';
import Settings from './pages/Settings';
import Generator from './pages/Generator';
import Login from './pages/Login';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPasswords();
  }, []);

  const fetchPasswords = async () => {
    try {
      const res = await getPasswords();
      setServices(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (newService) => {
    setServices([newService, ...services]);
  };

  const handleDelete = (id) => {
    setServices(services.filter(s => s._id !== id));
  };

  const filteredServices = services.filter(s =>
    s.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Vault</h1>
          <p className="text-gray-400">Securely manage your credentials</p>
        </div>
        <div className="flex gap-4">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-64 glass-input pl-10 pr-4 py-2 rounded-xl"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white px-4 py-2 rounded-xl font-medium shadow-lg shadow-primary-500/25 transition-all mb-1"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add Password</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-48 glass-panel rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.length > 0 ? (
            filteredServices.map(service => (
              <ServiceCard key={service._id} service={service} onDelete={handleDelete} />
            ))
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-500">
              <div className="p-4 bg-dark-800/50 rounded-full mb-4">
                <Shield size={48} className="opacity-30" />
              </div>
              <p className="text-lg">No passwords found</p>
              <button onClick={() => setIsModalOpen(true)} className="text-primary-400 hover:text-primary-300 mt-2">
                Add your first service
              </button>
            </div>
          )}
        </div>
      )}

      <AddServiceForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAdd}
      />
    </>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={
          !isAuthenticated ? <Login onLogin={() => setIsAuthenticated(true)} /> : <Navigate to="/" replace />
        } />
        <Route path="/" element={
          isAuthenticated ? <Layout /> : <Navigate to="/login" replace />
        }>
          <Route index element={<Dashboard />} />
          <Route path="generator" element={<Generator />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
