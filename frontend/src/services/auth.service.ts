import api from './api';

export const authService = {
  async register(data: any) {
    const response = await api.post('/auth/register', data);
    return response.data.data || response.data;
  },

  async login(credentials: any) {
    const response = await api.post('/auth/login', credentials);
    return response.data.data || response.data;
  },

  async logout(refreshToken: string) {
    const response = await api.post('/auth/logout', { refreshToken });
    return response.data.data || response.data;
  },

  async getCurrentProfile() {
    const response = await api.get('/users/profile');
    return response.data.data || response.data;
  },

  async refresh(refreshToken: string) {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data.data || response.data;
  },

  async forgotPassword(email: string) {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(data: any) {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  async changePassword(data: any) {
    const response = await api.post('/auth/change-password', data);
    return response.data;
  },

  async oauth(provider: string, code: string) {
    const response = await api.post('/auth/oauth', { provider, code });
    return response.data.data || response.data;
  }
};
