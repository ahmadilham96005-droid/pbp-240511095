import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import KendaraanForm from './components/KendaraanForm';
import KendaraanTable from './components/KendaraanTable';

const API_URL = 'http://localhost:5000/api/kendaraan';

export default function App() {
  const [kendaraanList, setKendaraanList] = useState([]);
  const [editingData, setEditingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, message: '', type: 'success' });

  const showNotification = (message, type = 'success') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: 'success' }), 3500);
  };

  // READ: Ambil data dari Express + MongoDB
  const fetchKendaraan = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setKendaraanList(res.data);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
      showNotification('Gagal terhubung ke server API!', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKendaraan();
  }, []);

  // CREATE & UPDATE
  const handleSave = async (formData) => {
    try {
      if (editingData) {
        await axios.put(`${API_URL}/${editingData._id}`, formData);
        setEditingData(null);
        showNotification('Data armada berhasil diperbarui!');
      } else {
        await axios.post(API_URL, formData);
        showNotification('Armada baru berhasil ditambahkan!');
      }
      fetchKendaraan();
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      showNotification('Error: ' + msg, 'error');
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus unit armada ini dari database?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        showNotification('Data armada berhasil dihapus!');
        fetchKendaraan();
      } catch (error) {
        showNotification('Gagal menghapus data!', 'error');
      }
    }
  };

  const totalTersedia = kendaraanList.filter((k) => k.status === 'Tersedia').length;
  const totalTersewa = kendaraanList.filter((k) => k.status === 'Tersewa').length;

  return (
    <div className="min-h-screen bg-[#090d16] text-gray-100">
      <Navbar
        totalArmada={kendaraanList.length}
        totalTersedia={totalTersedia}
        totalTersewa={totalTersewa}
      />

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Alert Banner */}
        {alert.show && (
          <div
            className={`p-4 rounded-2xl border text-xs font-semibold flex items-center justify-between ${
              alert.type === 'error'
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
            }`}
          >
            <span>{alert.message}</span>
            <button onClick={() => setAlert({ ...alert, show: false })}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}

        {/* Grid Utama Responsif */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <KendaraanForm
            onSubmit={handleSave}
            editingData={editingData}
            onCancelEdit={() => setEditingData(null)}
          />
          <KendaraanTable
            list={kendaraanList}
            loading={loading}
            onEdit={(data) => setEditingData(data)}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}