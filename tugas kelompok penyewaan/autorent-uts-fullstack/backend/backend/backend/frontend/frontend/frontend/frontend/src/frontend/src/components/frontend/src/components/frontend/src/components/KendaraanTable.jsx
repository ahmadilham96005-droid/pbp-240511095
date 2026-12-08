import React, { useState } from 'react';

export default function KendaraanTable({ list, loading, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [filterJenis, setFilterJenis] = useState('Semua');

  const filteredList = list.filter((item) => {
    const matchSearch =
      item.nama.toLowerCase().includes(search.toLowerCase()) ||
      item.plat.toLowerCase().includes(search.toLowerCase());
    const matchJenis = filterJenis === 'Semua' || item.jenis === filterJenis;
    return matchSearch && matchJenis;
  });

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  return (
    <div className="bg-gray-900/70 backdrop-blur-md p-6 rounded-3xl border border-gray-800 lg:col-span-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <h3 className="text-sm font-bold text-white">Database Armada Kendaraan</h3>

        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={filterJenis}
            onChange={(e) => setFilterJenis(e.target.value)}
            className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-gray-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="Semua">Semua Jenis</option>
            <option value="Mobil">Mobil</option>
            <option value="Motor">Motor</option>
          </select>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari merk atau nopol..."
            className="px-3.5 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 w-full sm:w-52"
          />
        </div>
      </div>

      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-gray-950/80 text-gray-400 font-semibold uppercase text-[10px] tracking-wider border-b border-gray-800">
            <tr>
              <th className="p-3">Jenis</th>
              <th className="p-3">Nama Armada</th>
              <th className="p-3">Nopol</th>
              <th className="p-3">Tarif/Hari</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {loading ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-cyan-400">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i> Memuat data dari server...
                </td>
              </tr>
            ) : filteredList.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  Tidak ada data armada kendaraan yang ditemukan.
                </td>
              </tr>
            ) : (
              filteredList.map((k) => {
                const badge =
                  k.status === 'Tersedia'
                    ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                    : k.status === 'Tersewa'
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                    : 'bg-rose-500/20 text-rose-400 border-rose-500/30';

                return (
                  <tr key={k._id} className="hover:bg-gray-800/40 transition">
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          k.jenis === 'Mobil'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-purple-500/20 text-purple-400'
                        }`}
                      >
                        {k.jenis}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-white">
                      {k.nama}{' '}
                      <span className="text-[10px] text-gray-500 font-normal">
                        ({k.transmisi})
                      </span>
                    </td>
                    <td className="p-3 font-mono uppercase text-gray-400">{k.plat}</td>
                    <td className="p-3 font-medium text-cyan-400">{formatRupiah(k.harga)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge}`}>
                        {k.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => onEdit(k)}
                        className="text-cyan-400 hover:text-cyan-300 p-1.5 bg-cyan-500/10 rounded-lg transition"
                        title="Edit"
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button
                        onClick={() => onDelete(k._id)}
                        className="text-rose-400 hover:text-rose-300 p-1.5 bg-rose-500/10 rounded-lg transition"
                        title="Hapus"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}