import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, BookOpen, FileText, Calendar, GraduationCap, MapPin, Clock, BellRing, BookOpenCheck, Lock } from 'lucide-react';
import API from '../../services/api';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [gpa, setGpa] = useState('0.00');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, gpaRes] = await Promise.all([
          API.get('/auth/profile'),
          API.get('/grade/gpa').catch(() => ({ data: { gpa: '0.00' } }))
        ]);
        setProfile(profileRes.data);
        setGpa(gpaRes.data.gpa);
      } catch (err) {
        console.error(err);
        setError('Gagal memuat profil Anda.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans text-gray-500">
        Memuat profil mahasiswa...
      </div>
    );
  }

  if (error || !profile || !profile.student) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans">
        <div className="bg-white p-8 rounded-2xl border border-red-100 shadow-lg text-center max-w-sm">
          <p className="text-red-600 font-semibold">{error || 'Profil akademik mahasiswa tidak ditemukan.'}</p>
        </div>
      </div>
    );
  }

  const { student } = profile;

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-5 text-white relative overflow-hidden shadow-md">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(59,130,246,0.25),transparent_50%)]" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-wider font-sans">Portal Mahasiswa</span>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">Selamat Datang Kembali,</h1>
              <h2 className="text-base md:text-lg font-bold text-slate-100 mt-0.5 leading-tight">{student.fullName}</h2>
            </div>
            <div className="flex gap-3">
              <Link
                to="/krs"
                className="flex items-center gap-1 px-3 py-2 bg-amber-400 text-slate-950 font-bold rounded-lg shadow-sm hover:scale-[1.01] hover:bg-amber-500 transition-all duration-200 text-xs uppercase tracking-wider font-sans cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" /> Isi KRS Baru
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Card & Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col items-center text-center h-fit">
            <div className="h-20 w-20 rounded-full bg-blue-50 border-4 border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <User className="h-10 w-10" />
            </div>
            <h3 className="font-extrabold text-slate-900 leading-tight text-sm">{student.fullName}</h3>
            <span className="text-[10px] text-slate-400 font-bold tracking-wider mt-0.5">{student.nim}</span>
            <div className="h-px w-full bg-slate-100 my-3" />
            <div className="text-left w-full space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-500">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="font-sans font-medium">{student.program}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="font-sans">Kampus Utama STIMI</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="font-sans">Tahun Masuk: 20{student.nim.substring(0, 2)}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            {/* Ringkasan Akademik */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <h3 className="font-extrabold text-slate-900 text-sm mb-3">Ringkasan Akademik</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-sans">Status Mahasiswa</span>
                  <span className="text-sm font-black text-emerald-600 block mt-0.5 font-sans">Aktif</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-sans">IPK Terakhir</span>
                  <span className="text-sm font-black text-slate-800 block mt-0.5 font-sans">{gpa}</span>
                </div>
              </div>
            </div>

            {/* Jadwal Kuliah Hari Ini */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-blue-600" />
                <h3 className="font-extrabold text-slate-900 text-sm">Jadwal Kuliah Hari Ini</h3>
              </div>
              <div className="space-y-2.5 font-sans">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-slate-800 text-xs block leading-tight">MK-102 Algoritma dan Pemrograman</span>
                    <span className="text-[10px] text-slate-450 mt-0.5 block">Dosen: Dr. Irwan Hermawan</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10.5px] font-black text-blue-700 block">08:00 - 10:30</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Lab Komputer 3</span>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-slate-800 text-xs block leading-tight">MK-104 Bahasa Inggris Akademik</span>
                    <span className="text-[10px] text-slate-450 mt-0.5 block">Dosen: Prof. Maria Ulfa</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10.5px] font-black text-blue-700 block">13:00 - 14:40</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Ruang A-204</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigasi Portal */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <h3 className="font-extrabold text-slate-900 text-sm mb-3">Navigasi Portal</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  to="/krs"
                  className="p-3 bg-blue-50/50 hover:bg-blue-50 border border-blue-100 rounded-xl flex items-center gap-2.5 transition-colors duration-200 cursor-pointer"
                >
                  <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">Formulir KRS</span>
                    <span className="text-[10px] text-slate-500 block font-sans">Pilih mata kuliah semester baru</span>
                  </div>
                </Link>

                <Link
                  to="/riwayat-krs"
                  className="p-3 bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-2.5 transition-colors duration-200 cursor-pointer"
                >
                  <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">Riwayat KRS</span>
                    <span className="text-[10px] text-slate-500 block font-sans">Lihat status persetujuan KRS</span>
                  </div>
                </Link>
                
                <Link
                  to="/transcript"
                  className="p-3 bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2.5 transition-colors duration-200 cursor-pointer"
                >
                  <div className="bg-emerald-600 p-1.5 rounded-lg text-white">
                    <BookOpenCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">Transkrip Nilai</span>
                    <span className="text-[10px] text-slate-500 block font-sans">Lihat IPK dan daftar nilai mata kuliah</span>
                  </div>
                </Link>

                <Link
                  to="/ganti-password"
                  className="p-3 bg-amber-50/50 hover:bg-amber-50 border border-amber-100 rounded-xl flex items-center gap-2.5 transition-colors duration-200 cursor-pointer"
                >
                  <div className="bg-amber-600 p-1.5 rounded-lg text-white">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">Ganti Password</span>
                    <span className="text-[10px] text-slate-500 block font-sans">Ubah kata sandi untuk keamanan akun</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Pengumuman Akademik Terbaru */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <div className="flex items-center gap-2 mb-3">
                <BellRing className="h-4 w-4 text-amber-500" />
                <h3 className="font-extrabold text-slate-900 text-sm">Pengumuman Akademik Terbaru</h3>
              </div>
              <div className="space-y-3 font-sans text-xs text-slate-650">
                <div className="pb-2.5 border-b border-slate-100">
                  <span className="text-[9.5px] text-slate-400 font-bold block">26 Juni 2026</span>
                  <span className="font-bold text-slate-800 block">Jadwal Ujian Akhir Semester (UAS)</span>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Pelaksanaan UAS Semester Genap dijadwalkan secara daring menggunakan aplikasi Safe Exam Browser mulai tanggal 15 Juli 2026.
                  </p>
                </div>
                <div>
                  <span className="text-[9.5px] text-slate-400 font-bold block">23 Juni 2026</span>
                  <span className="font-bold text-slate-800 block">Beasiswa Berprestasi STIMI</span>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Pendaftaran Beasiswa Unggul STIMI Anta Beranta Semester Ganjil 2026/2027 telah dibuka bagi mahasiswa dengan IPK &gt;= 3.75.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
