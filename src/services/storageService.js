const STORAGE_KEYS = {
  USERS: 'smartparking_users',
  REPORTS: 'smartparking_reports',
  CURRENT_USER: 'smartparking_current_user',
  TOKEN: 'smartparking_token',
};

const storageService = {
  get(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  init() {
    if (!this.get(STORAGE_KEYS.USERS)) {
      this.set(STORAGE_KEYS.USERS, [
        { id: 1, nama: 'Admin', email: 'admin@gmail.com', password: 'password123' },
        { id: 2, nama: 'Maulana Raafi', email: 'maulana@gmail.com', password: 'password123' }
      ]);
    }
    if (!this.get(STORAGE_KEYS.REPORTS)) {
      this.set(STORAGE_KEYS.REPORTS, [
        {
          id: 6,
          lokasi_tempat_sampah: 'bojongsoang',
          waktu_laporan: '2026-04-09T18:32',
          volume_sampah: 2,
          status_kondisi: 'Kosong',
          deskripsi: 'sample sample',
          file: '54c9f225baf32f6325b52b405346a983.jpeg',
          created_at: new Date().toISOString()
        }
      ]);
    }
  }
};

export { STORAGE_KEYS };
export default storageService;
