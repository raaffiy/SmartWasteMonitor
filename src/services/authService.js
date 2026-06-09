import api from './api';
import storageService, { STORAGE_KEYS } from './storageService';

const authService = {
  async login(nama, password) {
    try {
      const response = await api.post('/auth/login', { nama, password });
      if (response.data.success) {
        storageService.set(STORAGE_KEYS.CURRENT_USER, response.data.user);
        storageService.set(STORAGE_KEYS.TOKEN, response.data.token);
        return { success: true, user: response.data.user };
      }
      return { success: false, message: response.data.message };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Gagal login. Periksa koneksi backend!' 
      };
    }
  },

  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Gagal registrasi!' 
      };
    }
  },

  logout() {
    storageService.remove(STORAGE_KEYS.CURRENT_USER);
    storageService.remove(STORAGE_KEYS.TOKEN);
  },

  getCurrentUser() {
    return storageService.get(STORAGE_KEYS.CURRENT_USER);
  },

  isAuthenticated() {
    return !!storageService.get(STORAGE_KEYS.TOKEN);
  }
};

export default authService;
