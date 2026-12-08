import React from 'react';

export default function Navbar({ totalArmada, totalTersedia, totalTersewa }) {
  return (
    <header className="bg-gray-900/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
            <i className="fa-solid fa-car"></i>
          </div>
          <div>
            <h1 className="font-extrabold text-white text-lg tracking-wide flex items-center gap-2">
              AutoRent
              <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-md border border-cyan-500/30 font-mono">
                PRO MAX
              </span>
            </h1>
            <p className="text-xs text-gray-400">Sistem Manajemen Armada Kendaraan</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
          <div className="bg-gray-800/80 border border-gray-700 px-3.5 py-2 rounded-xl text-gray-300">
            Total Unit: <span className="text-white font-bold ml-1">{totalArmada}</span>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/30 px-3.5 py-2 rounded-xl text-cyan-400">
            Ready: <span className="font-bold ml-1">{totalTersedia}</span>
          </div>
          <div className="bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 rounded-xl text-amber-400">
            Tersewa: <span className="font-bold ml-1">{totalTersewa}</span>
          </div>
        </div>
      </div>
    </header>
  );
}