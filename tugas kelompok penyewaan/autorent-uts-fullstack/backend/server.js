const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const kendaraanRoutes = require('./routes/kendaraanRoutes');
const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autorent_db';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Terkoneksi'))
  .catch((err) => console.error('Gagal koneksi MongoDB:', err));

app.use('/api/kendaraan', kendaraanRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
