import api from './api';

// Trips
export const getDriverTrips = driverId => api.get(`/drivers/${driverId}/trips`);
export const getTripDetails = tripId => api.get(`/trips/${tripId}`);

// Fuel
export const addFuelEntry = data => api.post('/fuel', data);
export const getFuelEntries = driverId => api.get('/fuel', { params: { driver_id: driverId } });

// Expenses
export const addExpense = data => api.post('/expenses', data);
export const getExpenses = driverId => api.get('/expenses', { params: { driver_id: driverId } });

// Vehicle Inspection
export const submitInspection = data => api.post('/inspections', data);
export const getInspections = driverId => api.get('/inspections', { params: { driver_id: driverId } });

// Notifications
export const getNotifications = driverId => api.get('/notifications', { params: { driver_id: driverId } });
export const markAllRead = driverId => api.put('/notifications/mark-all-read', { driverId });

// Profile
export const getProfile = driverId => api.get(`/users/${driverId}`);
export const updateProfile = (driverId, data) => api.put(`/users/${driverId}`, data);

// Settings
export const getSettings = driverId => api.get(`/users/${driverId}/settings`);
export const updateSettings = (driverId, data) => api.put(`/users/${driverId}/settings`, data);

// Trip History (filterable)
export const getTripHistory = (driverId, params = {}) => api.get('/trips/history', { params: { driver_id: driverId, ...params } });

