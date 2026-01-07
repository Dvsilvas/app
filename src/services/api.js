/**
 * Lumiveta API Service
 * Handles all backend communication
 */

const API_BASE = import.meta.env.VITE_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL || '/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('lumiveta_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('lumiveta_token', token);
    } else {
      localStorage.removeItem('lumiveta_token');
    }
  }

  getToken() {
    return this.token || localStorage.getItem('lumiveta_token');
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(email, password, name) {
    const data = await this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  }

  async login(email, password) {
    const data = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  }

  async forgotPassword(email) {
    return this.request('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token, newPassword) {
    return this.request('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, new_password: newPassword }),
    });
  }

  async getMe() {
    return this.request('/api/auth/me');
  }

  logout() {
    this.setToken(null);
    localStorage.removeItem('lumiveta_user');
  }

  // Reflection endpoints
  async generateReflection(userInput) {
    return this.request('/api/reflections/generate', {
      method: 'POST',
      body: JSON.stringify({ user_input: userInput }),
    });
  }

  async getReflectionHistory(limit = 50, offset = 0) {
    return this.request(`/api/reflections/history?limit=${limit}&offset=${offset}`);
  }

  async getReflection(reflectionId) {
    return this.request(`/api/reflections/${reflectionId}`);
  }

  async saveReflection(reflectionId, fieldNotes) {
    return this.request(`/api/reflections/${reflectionId}/save`, {
      method: 'POST',
      body: JSON.stringify({ reflection_id: reflectionId, field_notes: fieldNotes }),
    });
  }

  async deleteReflection(reflectionId) {
    return this.request(`/api/reflections/${reflectionId}`, {
      method: 'DELETE',
    });
  }

  // Payment endpoints
  async createCheckout(planType) {
    return this.request('/api/payments/create-checkout', {
      method: 'POST',
      body: JSON.stringify({ 
        plan_type: planType,
        origin_url: window.location.origin
      }),
    });
  }

  async getPaymentStatus(sessionId) {
    return this.request(`/api/payments/status/${sessionId}`);
  }

  // Account endpoints
  async updateProfile(name) {
    return this.request('/api/account/profile', {
      method: 'PUT',
      body: JSON.stringify({ name }),
    });
  }

  async updatePassword(currentPassword, newPassword) {
    return this.request('/api/account/password', {
      method: 'PUT',
      body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
    });
  }

  async deleteAccount() {
    return this.request('/api/account', {
      method: 'DELETE',
    });
  }

  // Admin endpoints
  async getAdminWhitelist() {
    return this.request('/api/admin/whitelist');
  }

  async manageAdminWhitelist(email, action) {
    return this.request('/api/admin/whitelist', {
      method: 'POST',
      body: JSON.stringify({ email, action }),
    });
  }

  async getAdminSettings() {
    return this.request('/api/admin/settings');
  }

  async updateAdminSetting(settingKey, settingValue) {
    return this.request('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({ setting_key: settingKey, setting_value: settingValue }),
    });
  }

  async adminUserRecovery(email) {
    return this.request('/api/admin/user-recovery', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async getAdminUsers() {
    return this.request('/api/admin/users');
  }

  async masterRecovery(recoveryKey) {
    const data = await this.request('/api/admin/master-recovery', {
      method: 'POST',
      body: JSON.stringify({ recovery_key: recoveryKey }),
    });
    if (data.token) {
      this.setToken(data.token);
    }
    return data;
  }

  // Public settings
  async getPublicSettings() {
    return this.request('/api/settings/public');
  }

  // Health check
  async healthCheck() {
    return this.request('/api/health');
  }
}

export const api = new ApiService();
export default api;
