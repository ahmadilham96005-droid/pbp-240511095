const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const kendaraanRoutes = require('./routes/kendaraanRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi ke MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autorent_db';
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Terkoneksi'))
  .catch((err) => console.error('❌ Gagal koneksi MongoDB:', err));

// Endpoint API
app.get('/', (req, res) => {
  res.send('AutoRent Pro Max API is running...');
});
app.use('/api/kendaraan', kendaraanRoutes);

// Jalankan Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});