import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 px-4 border-t border-slate-800 mt-auto text-left font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-md">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-extrabold text-white text-base tracking-tight block leading-tight">
              STIMI
            </span>
            <span className="text-[10px] font-bold text-blue-400 tracking-wider uppercase block -mt-0.5 font-sans">
              Anta Beranta
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-500 text-center md:text-right font-sans">
          © {new Date().getFullYear()} STIMI Anta Beranta. Hak Cipta Dilindungi.
        </p>
      </div>
    </footer>
  );
}
