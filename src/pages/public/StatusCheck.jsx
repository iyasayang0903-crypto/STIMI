import React, { useState } from 'react';
import { Search, Loader2, CheckCircle2, XCircle, AlertCircle, ArrowRight, UserCheck, KeyRound, BookOpen, User, Key, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';

export default function StatusCheck() {
  const [regNum, setRegNum] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!regNum.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await API.get(`/pmb/status/${regNum.trim()}`);
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Nomor pendaftaran tidak ditemukan.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-xs font-sans">
            <CheckCircle2 className="h-3.5 w-3.5" /> Diterima
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 font-bold text-xs font-sans">
            <XCircle className="h-3.5 w-3.5" /> Ditolak
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-bold text-xs font-sans">
            <AlertCircle className="h-3.5 w-3.5 animate-pulse" /> Sedang Diproses
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-6">
        {/* Kolom Kiri: Input Cek Status & Hasil */}
        <div className="md:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 text-left">
            <h2 className="text-xl font-extrabold text-slate-900 leading-tight">Periksa Status Penerimaan</h2>
            <p className="text-xs text-slate-500 mt-1 font-light leading-relaxed">
              Masukkan Nomor Pendaftaran (misal: PMB-2026-0001) yang Anda dapatkan setelah pendaftaran.
            </p>

            <form onSubmit={handleSearch} className="mt-4 flex gap-2">
              <input
                type="text"
                value={regNum}
                onChange={(e) => setRegNum(e.target.value)}
                required
                placeholder="Nomor Pendaftaran"
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-650 transition-all font-mono font-bold tracking-wider text-xs bg-slate-50 focus:bg-white text-slate-800"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm hover:scale-[1.01] flex items-center gap-1.5 text-xs uppercase tracking-wider font-sans cursor-pointer shrink-0"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Cari
              </button>
            </form>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold font-sans">
                {error}
              </div>
            )}
          </div>

          {result && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base leading-tight">{result.fullName}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{result.program}</p>
                </div>
                <div>{getStatusBadge(result.status)}</div>
              </div>

              {result.status === 'ACCEPTED' && !result.isReRegistered && (
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-800 font-medium font-sans leading-relaxed">
                    <strong>Selamat! Anda dinyatakan Lulus Seleksi.</strong><br/><br/>
                    Tahap selanjutnya adalah melakukan <strong>Pendaftaran Ulang</strong>. Silakan datang ke kampus STIMI Anta Beranta untuk melakukan pembayaran administrasi (uang gedung, seragam, dll).
                    <br/><br/>
                    <em>Catatan: Akun mahasiswa (NIM & Password) akan dibuatkan oleh admin setelah Anda menyelesaikan proses pendaftaran ulang. Silakan cek halaman ini kembali nanti.</em>
                  </div>
                </div>
              )}

              {result.status === 'ACCEPTED' && result.isReRegistered && (
                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs text-emerald-850 font-medium font-sans leading-relaxed">
                    Pendaftaran ulang berhasil! Silakan catat kredensial login di bawah ini untuk mengakses portal akademik Anda.
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* NIM Card */}
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 relative overflow-hidden">
                      <UserCheck className="h-6 w-6 text-blue-500/10 absolute -right-1 -bottom-1 scale-150" />
                      <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">NIM (Username Login)</span>
                      <span className="text-base font-black text-slate-900 font-mono tracking-wider block mt-0.5">{result.nim}</span>
                    </div>

                    {/* Password Card */}
                    <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-150 relative overflow-hidden">
                      <KeyRound className="h-6 w-6 text-blue-500/10 absolute -right-1 -bottom-1 scale-150" />
                      <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Password Anda</span>
                      <span className="text-base font-black text-slate-900 font-mono tracking-wider block mt-0.5">{result.defaultPassword}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/login"
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg shadow-sm transition-all duration-150 text-xs uppercase tracking-wider font-sans cursor-pointer"
                    >
                      Masuk ke Portal Akademik <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}

              {result.status === 'REJECTED' && (
                <div className="p-3 bg-red-50/50 border border-red-100 rounded-xl text-xs text-red-800 font-medium font-sans leading-relaxed">
                  Mohon maaf, pendaftaran Anda belum dapat diterima pada periode pendaftaran ini. Tetap semangat dan terima kasih atas ketertarikan Anda terhadap STIMI Anta Beranta.
                </div>
              )}

              {result.status === 'PENDING' && (
                <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs text-amber-800 font-medium font-sans leading-relaxed">
                  Pendaftaran Anda sedang ditinjau oleh tim seleksi PMB STIMI Anta Beranta. Silakan periksa halaman ini secara berkala untuk pembaruan status Anda.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Kolom Kanan: Panduan Pasca Diterima / Info Alur PMB */}
        <div className="md:col-span-2 space-y-4">
          {result && result.status === 'ACCEPTED' ? (
            /* Panduan langkah setelah diterima */
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Langkah Setelah Diterima
              </h3>
              <div className="space-y-4 text-xs font-sans text-slate-650">
                <div className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <span className="font-bold text-slate-800 block">Masuk ke Portal Akademik</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Gunakan NIM dan Password default yang tertera di sebelah kiri.</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <span className="font-bold text-slate-800 block">Lengkapi Profil Mahasiswa</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Lengkapi biodata mahasiswa secara mendetail untuk kebutuhan pelaporan PDDIKTI.</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <span className="font-bold text-slate-800 block">Isi Kartu Rencana Studi (KRS)</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Pilih mata kuliah yang akan ditempuh pada semester pertama ini (maksimal 24 SKS).</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">4</div>
                  <div>
                    <span className="font-bold text-slate-800 block">Pantau Riwayat & Persetujuan</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Tunggu persetujuan KRS Anda dari bagian administrasi akademik.</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Panduan Umum Alur Penerimaan PMB */
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-md">
              <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informasi Proses Seleksi
              </h3>
              <div className="space-y-4 text-xs font-sans text-slate-650">
                <div className="flex gap-2.5">
                  <BookOpen className="h-4.5 w-4.5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">Verifikasi Administratif</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Pemeriksaan kelengkapan berkas sekolah asal serta validitas email calon mahasiswa.</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <User className="h-4.5 w-4.5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">Generate Akun Mahasiswa Baru</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">NIM baru digenerate secara otomatis menggunakan pola ID tahun akademik terkini.</span>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Key className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">Kredensial Keamanan</span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">Password default di-generate secara acak berkekuatan tinggi demi perlindungan akun mahasiswa.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
