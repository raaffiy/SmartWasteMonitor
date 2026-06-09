const db = require('../database');

const Report = {
  async getAll() {
    const [rows] = await db.execute('SELECT * FROM reports ORDER BY created_at DESC');
    return rows;
  },

  async getById(id) {
    const [rows] = await db.execute('SELECT * FROM reports WHERE id = ?', [id]);
    return rows[0];
  },

  async create(reportData) {
    console.log('Model - Creating report with data:', reportData);
    const [result] = await db.execute(
      'INSERT INTO reports (user_id, lokasi_tempat_sampah, waktu_laporan, volume_sampah, status_kondisi, deskripsi, file) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        reportData.user_id,
        reportData.lokasi_tempat_sampah,
        reportData.waktu_laporan,
        reportData.volume_sampah,
        reportData.status_kondisi,
        reportData.deskripsi,
        reportData.file
      ]
    );
    return result;
  },

  async update(id, reportData) {
    const [result] = await db.execute(
      'UPDATE reports SET lokasi_tempat_sampah = ?, waktu_laporan = ?, volume_sampah = ?, status_kondisi = ?, deskripsi = ?, file = ? WHERE id = ?',
      [
        reportData.lokasi_tempat_sampah,
        reportData.waktu_laporan,
        reportData.volume_sampah,
        reportData.status_kondisi,
        reportData.deskripsi,
        reportData.file,
        id
      ]
    );
    return result;
  },

  async delete(id) {
    const [result] = await db.execute('DELETE FROM reports WHERE id = ?', [id]);
    return result;
  }
};

module.exports = Report;
