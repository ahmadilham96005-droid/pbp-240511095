import React, { useState } from 'react';

export default function KendaraanTable({ list, loading, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const filteredList = list.filter((i) => i.nama.toLowerCase().includes(search.toLowerCase()) || i.plat.toLowerCase().includes(search.toLowerCase()));
  const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

  return (
    <div className="bg-gray-900/70 p-6 rounded-3xl border border-gray-800 lg:col-span-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-800 gap-3">
        <h3 className="text-sm font-bold text-white">Database Armada Kendaraan</h3>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari merk atau nopol..." className="px-3.5 py-1.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white w-full sm:w-56" />
      </div>
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-gray-950/80 text-gray-400 font-semibold uppercase text-[10px] border-b border-gray-800">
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
              <tr><td colSpan="6" className="p-8 text-center text-cyan-400">Memuat data...</td></tr>
            ) : filteredList.length === 0 ? (
              <tr><td colSpan="6" className="p-8 text-center text-gray-500">Belum ada data armada.</td></tr>
            ) : (
              filteredList.map((k) => (
                <tr key={k._id} className="hover:bg-gray-800/40">
                  <td className="p-3">{k.jenis}</td>
                  <td className="p-3 font-semibold text-white">{k.nama} ({k.transmisi})</td>
                  <td className="p-3 font-mono uppercase text-gray-400">{k.plat}</td>
                  <td className="p-3 font-medium text-cyan-400">{formatRupiah(k.harga)}</td>
                  <td className="p-3">{k.status}</td>
                  <td className="p-3 text-right space-x-2">
                    <button onClick={() => onEdit(k)} className="text-cyan-400 p-1"><i className="fa-solid fa-pen"></i></button>
                    <button onClick={() => onDelete(k._id)} className="text-rose-400 p-1"><i className="fa-solid fa-trash"></i></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
