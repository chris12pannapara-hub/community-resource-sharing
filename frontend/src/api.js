import axios from 'axios';
const API_BASE = 'http://localhost:5000/api';

export const register = (data) => axios.post(`${API_BASE}/users/register`, data);
export const login = (data) => axios.post(`${API_BASE}/users/login`, data);

export const getItems = () => axios.get(`${API_BASE}/items`);
export const addItem = (data) => axios.post(`${API_BASE}/items`, data);
export const borrowItem = (itemId, userId) => axios.post(`${API_BASE}/items/${itemId}/borrow`, { userId });
