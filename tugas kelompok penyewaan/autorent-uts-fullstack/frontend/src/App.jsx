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

  const fetchKendaraan = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setKendaraanList(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchKendaraan(); }, []);

  const handleSave = async (formData) => {
    try {
      if (editingData) {
        await axios.put(`${API_URL}/${editingData._id}`, formData);
        setEditingData(null);
      } else {
        await axios.post(API_URL, formData);
      }
      fetchKendaraan();
    } catch (error) {
      alert('Gagal menyimpan: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin hapus data ini?')) {
      await axios.delete(`${API_URL}/${id}`);
      fetchKendaraan();
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-gray-100">
      <Navbar
        totalArmada={kendaraanList.length}
        totalTersedia={kendaraanList.filter((k) => k.status === 'Tersedia').length}
        totalTersewa={kendaraanList.filter((k) => k.status === 'Tersewa').length}
      />
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <KendaraanForm onSubmit={handleSave} editingData={editingData} onCancelEdit={() => setEditingData(null)} />
          <KendaraanTable list={kendaraanList} loading={loading} onEdit={setEditingData} onDelete={handleDelete} />
        </div>
      </main>
    </div>
  );
}
