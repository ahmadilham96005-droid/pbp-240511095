const mongoose = require('mongoose');

const kendaraanSchema = new mongoose.Schema({
  jenis: { type: String, required: true, enum: ['Mobil', 'Motor'] },
  nama: { type: String, required: true, trim: true },
  plat: { type: String, required: true, unique: true, uppercase: true, trim: true },
  harga: { type: Number, required: true, min: 0 },
  transmisi: { type: String, required: true, enum: ['Automatic', 'Manual'] },
  status: { type: String, default: 'Tersedia', enum: ['Tersedia', 'Tersewa', 'Perawatan'] }
}, { timestamps: true });

module.exports = mongoose.model('Kendaraan', kendaraanSchema);
