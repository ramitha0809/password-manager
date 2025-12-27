import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api',
});

export const getPasswords = () => api.get('/passwords');
export const addPassword = (data) => api.post('/passwords', data);
export const decryptPassword = (id) => api.post('/passwords/decrypt', { id });
export const deletePassword = (id) => api.delete(`/passwords/${id}`);

export default api;
