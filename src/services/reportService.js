import api from './api';

const reportService = {
  async getAll() {
    try {
      const response = await api.get('/reports');
      return response.data;
    } catch (error) {
      console.error('Error fetching reports:', error);
      return [];
    }
  },

  async getById(id) {
    try {
      const response = await api.get(`/reports/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching report ${id}:`, error);
      return null;
    }
  },

  async save(reportData, file) {
    try {
      const formData = new FormData();
      Object.keys(reportData).forEach(key => {
        if (reportData[key] !== null && reportData[key] !== undefined) {
          formData.append(key, reportData[key]);
        }
      });

      if (file) {
        formData.append('file', file);
      }

      if (reportData.id) {
        // Update
        const response = await api.put(`/reports/${reportData.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
      } else {
        // Create
        const response = await api.post('/reports', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
      }
    } catch (error) {
      console.error('Error saving report:', error);
      return { success: false, message: error.response?.data?.message || 'Gagal menyimpan laporan' };
    }
  },

  async delete(id) {
    try {
      const response = await api.delete(`/reports/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting report ${id}:`, error);
      return { success: false, message: 'Gagal menghapus laporan' };
    }
  }
};

export default reportService;
