import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// API Functions
export const fetchAllCustomers = async () => {
    try {
        const response = await api.get('/customers');
        return response.data;
    } catch (error) {
        console.error('Error fetching all customers:', error);
        throw error;
    }
};

export const fetchMetrics = async () => {
    try {
        const response = await api.get('/metrics/today');
        return response.data;
    } catch (error) {
        console.error('Error fetching metrics:', error);
        throw error;
    }
};

export const fetchBaristas = async () => {
    try {
        const response = await api.get('/baristas');
        return response.data;
    } catch (error) {
        console.error('Error fetching baristas:', error);
        throw error;
    }
};

export const fetchWaitingOrders = async () => {
    try {
        const response = await api.get('/customers/waiting');
        return response.data;
    } catch (error) {
        console.error('Error fetching waiting orders:', error);
        throw error;
    }
};

export const fetchServingOrders = async () => {
    try {
        const response = await api.get('/customers/serving');
        return response.data;
    } catch (error) {
        console.error('Error fetching serving orders:', error);
        throw error;
    }
};

export const addCustomer = async (orderData) => {
    try {
        const response = await api.post('/customers', orderData);
        return response.data;
    } catch (error) {
        console.error('Error adding customer:', error);
        throw error;
    }
};

export const resetMetrics = async () => {
    try {
        const response = await api.post('/metrics/reset');
        return response.data;
    } catch (error) {
        console.error('Error resetting metrics:', error);
        throw error;
    }
};

export const startRushHour = async () => {
    try {
        const response = await api.post('/simulation/rush-hour');
        return response.data;
    } catch (error) {
        console.error('Error starting rush hour:', error);
        throw error;
    }
};

// Statistics & Complaints
export const fetchTestCases = async () => {
    try {
        const response = await api.get('/stats/test-cases');
        return response.data;
    } catch (error) {
        console.error('Error fetching test cases:', error);
        throw error;
    }
};

export const fetchSummary = async () => {
    try {
        const response = await api.get('/stats/summary');
        return response.data;
    } catch (error) {
        console.error('Error fetching summary:', error);
        throw error;
    }
};

export const submitComplaint = async (complaint) => {
    try {
        const response = await api.post('/stats/complaints', complaint);
        return response.data;
    } catch (error) {
        console.error('Error submitting complaint:', error);
        throw error;
    }
};

export const fetchComplaints = async () => {
    try {
        const response = await api.get('/stats/complaints');
        return response.data;
    } catch (error) {
        console.error('Error fetching complaints:', error);
        throw error;
    }
};

// Full Simulation Engine
export const runFullSimulation = async () => {
    try {
        const response = await api.post('/simulation/run');
        return response.data;
    } catch (error) {
        console.error('Error starting full simulation:', error);
        throw error;
    }
};

export const fetchSimulationStatus = async () => {
    try {
        const response = await api.get('/simulation/status');
        return response.data;
    } catch (error) {
        console.error('Error fetching simulation status:', error);
        throw error;
    }
};

export const fetchSimulationAnalytics = async () => {
    try {
        const response = await api.get('/metrics/simulation');
        return response.data;
    } catch (error) {
        console.error('Error fetching simulation analytics:', error);
        throw error;
    }
};

export const fetchTimeline = async () => {
    try {
        const response = await api.get('/metrics/timeline');
        return response.data;
    } catch (error) {
        console.error('Error fetching timeline:', error);
        throw error;
    }
};

export default api;
