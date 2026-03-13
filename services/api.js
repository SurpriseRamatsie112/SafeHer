// SafeHer — API Service
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
    constructor() {
        this.baseUrl = API_BASE;
        this.token = null;
    }

    setToken(token) {
        this.token = token;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...(this.token && { Authorization: `Bearer ${this.token}` }),
            ...options.headers,
        };

        const response = await fetch(url, { ...options, headers });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Request failed' }));
            throw new Error(error.message || `HTTP ${response.status}`);
        }

        return response.json();
    }

    // Auth
    async registerUser(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }

    async getProfile() {
        return this.request('/auth/profile');
    }

    // Alerts
    async createAlert(alertData) {
        return this.request('/alerts', {
            method: 'POST',
            body: JSON.stringify(alertData),
        });
    }

    async getNearbyAlerts(lat, lng, radius = 5) {
        return this.request(`/alerts/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
    }

    async resolveAlert(alertId) {
        return this.request(`/alerts/${alertId}/resolve`, { method: 'PUT' });
    }

    // Verification
    async verifyFace(formData) {
        const url = `${this.baseUrl}/verify/face`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                ...(this.token && { Authorization: `Bearer ${this.token}` }),
            },
            body: formData,
        });
        if (!response.ok) throw new Error('Face verification failed');
        return response.json();
    }

    async verifyDocument(formData) {
        const url = `${this.baseUrl}/verify/document`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                ...(this.token && { Authorization: `Bearer ${this.token}` }),
            },
            body: formData,
        });
        if (!response.ok) throw new Error('Document verification failed');
        return response.json();
    }

    async getVerificationStatus() {
        return this.request('/verify/status');
    }

    // Users
    async getNearbyUsers(lat, lng, radius = 5) {
        return this.request(`/users/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
    }
}

export const api = new ApiService();
export default api;
