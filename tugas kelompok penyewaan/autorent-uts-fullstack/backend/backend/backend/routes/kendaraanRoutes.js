const express = require('express');
const router = express.Router();
const Kendaraan = require('../models/Kendaraan');

// READ: Ambil semua data kendaraan
router.get('/', async (req, res) => {
  try {
    const data = await Kendaraan.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data: ' + err.message });
  }
});

// CREATE: Tambah kendaraan baru
router.post('/', async (req, res) => {
  try {
    const kendaraanBaru = new Kendaraan(req.body);
    const saved = await kendaraanBaru.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Gagal menambah data: ' + err.message });
  }
});

// UPDATE: Ubah data kendaraan berdasarkan ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Kendaraan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: 'Kendaraan tidak ditemukan' });
    }
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Gagal memperbarui data: ' + err.message });
  }
});

// DELETE: Hapus kendaraan berdasarkan ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Kendaraan.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Kendaraan tidak ditemukan' });
    }
    res.status(200).json({ message: 'Data kendaraan berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus data: ' + err.message });
  }
});

module.exports = router;