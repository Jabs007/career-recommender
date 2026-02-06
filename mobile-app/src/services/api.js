import axios from 'axios';
import Constants from 'expo-constants';

// Automatically detect the backend URL based on where the app is running
const getBackendUrl = () => {
    // 1. Check if a specific API URL is configured in app.json
    const configuredUrl = Constants.expoConfig?.extra?.apiUrl;
    if (configuredUrl) return configuredUrl;

    // 2. If running on a physical device, use the Metro host IP
    if (Constants.expoConfig?.hostUri) {
        const hostIp = Constants.expoConfig.hostUri.split(':')[0];
        return `http://${hostIp}:8000`;
    }

    // 3. Fallback to localhost (for simulators/web)
    return 'http://localhost:8000';
};

const API_URL = getBackendUrl();
console.log('🔗 Connected to Backend:', API_URL);

const api = axios.create({
    baseURL: API_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const careerApi = {
    // Health check
    healthCheck: async () => {
        const response = await api.get('/');
        return response.data;
    },

    // Get recommendations
    getRecommendations: async (careerInterest, kcseResults, topN = 10) => {
        const response = await api.post('/api/v1/recommendations', {
            career_interest: careerInterest,
            kcse_results: kcseResults,
            top_n: topN,
        });
        return response.data;
    },

    // Get departments
    getDepartments: async () => {
        const response = await api.get('/api/v1/departments');
        return response.data;
    },

    // Get department info
    getDepartmentInfo: async (departmentName) => {
        const response = await api.get(`/api/v1/departments/${departmentName}`);
        return response.data;
    },

    // Search programs
    searchPrograms: async (query, limit = 20) => {
        const response = await api.get('/api/v1/programs/search', {
            params: { query, limit },
        });
        return response.data;
    },

    // Get statistics
    getStatistics: async () => {
        const response = await api.get('/api/v1/stats');
        return response.data;
    },

    // Get grade options
    getGradeOptions: async () => {
        const response = await api.get('/api/v1/grades');
        return response.data;
    },
};

export default api;
