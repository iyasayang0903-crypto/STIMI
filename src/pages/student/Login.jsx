import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, User, ArrowRight, Info, Bell } from 'lucide-react';
import API from '../../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await API.post('/auth/login', { username, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      if (user.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
      
      // Force page refresh to update navbar
      window.location.reload();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Username atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 flex items-center justify-center font-sans text-left">
      <div className="max-w-3xl w-full grid md:grid-cols-2 gap-6">
        {/* Kolom Kiri: Form Login Utama */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden h-fit">
          <div className="bg-slate-900 border-b border-slate-800 p-5 text-white text-center">
            <div className="inline-flex p-2 rounded-lg bg-blue-600/20 border border-blue-500/20 mb-2">
              <GraduationCap className="h-5 w-5 text-blue-400" />
            </div>
            <h2 className="text-lg font-black uppercase tracking-wider">Portal Akademik STIMI</h2>
            <p className="text-[10px] text-slate-400 mt-1 font-medium font-sans">
              Silakan masuk menggunakan NIM (Mahasiswa) atau Username (Staf/Admin).
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-5 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-bold font-sans">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-[10px] font-black text-slate-700 uppercase tracking-wider">Username / NIM</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="NIM atau Username"
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-650 transition-all font-sans text-xs bg-slate-50 focus:bg-white text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-black text-slate-700 uppercase tracking-wider">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Masukkan Password Anda"
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-650 transition-all font-sans text-xs bg-slate-50 focus:bg-white text-slate-800"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-extrabold rounded-lg shadow-sm transition-all duration-150 disabled:opacity-50 text-xs uppercase tracking-wider font-sans cursor-pointer"
            >
              {loading ? 'Memproses Autentikasi...' : 'Masuk Portal'} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="px-5 pb-5">
            <div className="flex gap-2 p-3 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-600 leading-relaxed font-sans font-medium">
              <Info className="h-4 w-4 text-blue-650 shrink-0 mt-0.5" />
              <p>
                <strong>Bantuan Kredensial:</strong> Pengguna demo dapat login menggunakan username <code>admin</code> (password <code>admin123</code>). Untuk mahasiswa baru, gunakan NIM dan Password unik yang didapatkan setelah Verifikasi Daftar Ulang.
              </p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pengumuman Resmi */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-md h-fit">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3">
            <Bell className="h-4 w-4 text-blue-600 shrink-0" />
            <h3 className="font-black text-xs text-slate-900 uppercase tracking-wider">Pengumuman Resmi</h3>
          </div>
          <div className="space-y-3 font-sans text-xs">
            <div className="border-l-2 border-blue-650 pl-3">
              <span className="text-[9px] text-slate-400 font-bold block">25 Juni 2026</span>
              <span className="font-extrabold text-slate-800 block">Jadwal Pengisian KRS Online</span>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-light">
                Pengisian KRS Semester Ganjil dibuka s.d 10 Juli 2026. Mohon segera melengkapi pengisian sebelum tenggat.
              </p>
            </div>
            <div className="border-l-2 border-indigo-650 pl-3">
              <span className="text-[9px] text-slate-400 font-bold block">24 Juni 2026</span>
              <span className="font-extrabold text-slate-800 block">Panduan SKS Mahasiswa</span>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-light">
                Batas maksimum pengambilan adalah 24 SKS. Konsultasikan mata kuliah pilihan Anda dengan Dosen Wali terlebih dahulu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
