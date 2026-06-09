const express = require('express');
const router = express.Router();
const Report = require('../models/reportModel');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', authMiddleware, async (req, res) => {
  try {
    const reports = await Report.getAll();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const report = await Report.getById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Laporan tidak ditemukan' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    console.log('Received body:', req.body);
    const { lokasi_tempat_sampah, waktu_laporan, volume_sampah, deskripsi } = req.body;
    const file = req.file ? req.file.filename : '';

    if (!lokasi_tempat_sampah || !waktu_laporan || !volume_sampah) {
      console.log('Missing required fields');
      return res.status(400).json({ message: 'Mohon isi semua field yang wajib!' });
    }

    // Format date for MySQL DATETIME
    const formattedDate = waktu_laporan.replace('T', ' ');

    // Otomatisasi status berdasarkan volume sampah
    let status_kondisi = 'Kosong';
    const num = parseInt(volume_sampah);
    if (num > 40 && num <= 80) status_kondisi = 'Penuh';
    else if (num > 80) status_kondisi = 'Overflow';

    const reportData = {
      user_id: req.user.id,
      lokasi_tempat_sampah,
      waktu_laporan: formattedDate,
      volume_sampah: num,
      status_kondisi,
      deskripsi: deskripsi || '',
      file
    };

    const result = await Report.create(reportData);
    res.status(201).json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('CRITICAL ERROR in POST /api/reports:', error);
    res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
});

router.put('/:id', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const { lokasi_tempat_sampah, waktu_laporan, volume_sampah, deskripsi } = req.body;
    const existingReport = await Report.getById(req.params.id);
    
    if (!existingReport) return res.status(404).json({ message: 'Laporan tidak ditemukan' });

    // Format date for MySQL DATETIME
    const formattedDate = waktu_laporan ? waktu_laporan.replace('T', ' ') : existingReport.waktu_laporan;

    // Otomatisasi status berdasarkan volume sampah
    let status_kondisi = 'Kosong';
    const num = parseInt(volume_sampah || existingReport.volume_sampah);
    if (num > 40 && num <= 80) status_kondisi = 'Penuh';
    else if (num > 80) status_kondisi = 'Overflow';

    const file = req.file ? req.file.filename : req.body.existing_file;

    const reportData = {
      lokasi_tempat_sampah: lokasi_tempat_sampah || existingReport.lokasi_tempat_sampah,
      waktu_laporan: formattedDate,
      volume_sampah: num,
      status_kondisi,
      deskripsi: deskripsi || existingReport.deskripsi,
      file
    };

    await Report.update(req.params.id, reportData);
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating report:', error);
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Report.delete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
