import React, { useState, useEffect } from 'react';

const initialForm = {
  jenis: 'Mobil',
  nama: '',
  plat: '',
  harga: '',
  transmisi: 'Automatic',
  status: 'Tersedia',
};

export default function KendaraanForm({ onSubmit, editingData, onCancelEdit }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingData) {
      setForm({
        jenis: editingData.jenis,
        nama: editingData.nama,
        plat: editingData.plat,
        harga: editingData.harga,
        transmisi: editingData.transmisi,
        status: editingData.status,
      });
    } else {
      setForm(initialForm);
    }
  }, [editingData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      plat: form.plat.toUpperCase(),
      harga: Number(form.harga),
    });
    if (!editingData) {
      setForm(initialForm);
    }
  };

  return (
    <div className="bg-gray-900/70 backdrop-blur-md p-6 rounded-3xl border border-gray-800 h-fit">
      <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
        <i className={`fa-solid ${editingData ? 'fa-pen-to-square text-amber-400' : 'fa-square-plus text-cyan-400'}`}></i>
        {editingData ? 'Edit Data Armada' : 'Tambah Armada Baru'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1">Kategori Jenis</label>
          <select
            name="jenis"
            value={form.jenis}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="Mobil">Mobil (Roda 4)</option>
            <option value="Motor">Motor (Roda 2)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1">Merk & Nama Kendaraan</label>
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            required
            placeholder="Contoh: Toyota Fortuner GR"
            className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1">Plat Nomor (Nopol)</label>
          <input
            type="text"
            name="plat"
            value={form.plat}
            onChange={handleChange}
            required
            placeholder="B 1234 ABC"
            className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white uppercase font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-400 mb-1">Tarif Sewa / Hari (Rp)</label>
          <input
            type="number"
            name="harga"
            value={form.harga}
            onChange={handleChange}
            required
            min="0"
            placeholder="350000"
            className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Transmisi</label>
            <select
              name="transmisi"
              value={form.transmisi}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Tersedia">Tersedia</option>
              <option value="Tersewa">Tersewa</option>
              <option value="Perawatan">Perawatan</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white font-bold text-xs rounded-xl transition"
          >
            {editingData ? 'Update Data' : 'Simpan Data'}
          </button>
          {editingData && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs rounded-xl transition"
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}