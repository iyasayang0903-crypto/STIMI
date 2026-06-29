import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, ArrowRight, Copy, Check, Info, ShieldCheck, PhoneCall, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';

export default function PMBForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    originSchool: '',
    email: '',
    program: '',
    phone: '',
    birthPlace: '',
    birthDate: '',
    gender: '',
    address: '',
    nisn: '',
    photo: null,
    reportCard: null,
    diploma: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);
  const [copied, setCopied] = useState(false);

  const programs = [
    'S1 Teknik Informatika',
    'S1 Sistem Informasi',
    'S1 Manajemen Informatika',
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });
      const response = await API.post('/pmb/register', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccessData(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Terjadi kesalahan saat mendaftar.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (successData) {
      navigator.clipboard.writeText(successData.registrationNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inputClass = "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-650 transition-all font-sans text-xs bg-slate-50 focus:bg-white text-slate-800";
  const labelClass = "block text-[10px] font-black text-slate-700 uppercase tracking-wider mb-1";

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto">
        {!successData ? (
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3 bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden h-fit">
              <div className="bg-slate-900 border-b border-slate-800 p-5 text-white">
                <div className="inline-flex p-2 rounded-lg bg-blue-600/20 border border-blue-500/20 mb-2">
                  <ClipboardList className="h-5 w-5 text-blue-400" />
                </div>
                <h2 className="text-lg font-black uppercase tracking-wider">Penerimaan Mahasiswa Baru (PMB)</h2>
                <p className="text-[10px] text-slate-400 mt-1 font-medium font-sans leading-relaxed">
                  Lengkapi seluruh informasi data diri Anda di bawah ini secara valid untuk pengajuan registrasi calon mahasiswa STIMI.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-bold font-sans">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Nama Lengkap</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Sesuai ijazah" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>NISN</label>
                    <input type="text" name="nisn" value={formData.nisn} onChange={handleChange} required placeholder="Nomor Induk Siswa" className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Tempat Lahir</label>
                    <input type="text" name="birthPlace" value={formData.birthPlace} onChange={handleChange} required placeholder="Kota kelahiran" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Tanggal Lahir</label>
                    <input type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} required className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Jenis Kelamin</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} required className={inputClass + ' cursor-pointer'}>
                      <option value="" disabled>-- Pilih --</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Program Studi Pilihan</label>
                    <select name="program" value={formData.program} onChange={handleChange} required className={inputClass + ' cursor-pointer'}>
                      <option value="" disabled>-- Pilih Program Studi --</option>
                      {programs.map((p, idx) => (
                        <option key={idx} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Alamat Lengkap</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} required placeholder="Alamat domisili saat ini" className={inputClass} rows="2" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Alamat Email Aktif</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="email@domain.com" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>No. HP / WhatsApp</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="0812xxxxxx" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Asal Sekolah</label>
                  <input type="text" name="originSchool" value={formData.originSchool} onChange={handleChange} required placeholder="Contoh: SMA Negeri 1 Kota Asal" className={inputClass} />
                </div>

                {/* File Uploads */}
                <div className="space-y-3 p-4 bg-slate-100 rounded-lg border border-slate-200 mt-4">
                  <h3 className="font-bold text-xs text-slate-800 uppercase mb-2">Unggah Dokumen Berkas</h3>
                  <div>
                    <label className={labelClass}>Pas Foto 3x4 (JPG/PNG)</label>
                    <input type="file" name="photo" onChange={handleChange} required accept="image/*" className={inputClass + ' file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100'} />
                  </div>
                  <div>
                    <label className={labelClass}>Scan Rapor Semester 1-5 (PDF/Gambar)</label>
                    <input type="file" name="reportCard" onChange={handleChange} required accept="image/*,application/pdf" className={inputClass + ' file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100'} />
                  </div>
                  <div>
                    <label className={labelClass}>Scan Ijazah / SKL (PDF/Gambar)</label>
                    <input type="file" name="diploma" onChange={handleChange} required accept="image/*,application/pdf" className={inputClass + ' file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100'} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-extrabold rounded-lg shadow-sm transition-all duration-150 disabled:opacity-50 text-xs uppercase tracking-wider font-sans cursor-pointer mt-4"
                >
                  {loading ? 'Mengirim Data...' : 'Kirim Pendaftaran PMB'} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Sidebar Informasi Pendaftaran */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-md">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3">
                  <Info className="h-4 w-4 text-blue-600" />
                  <h3 className="font-black text-xs text-slate-900 uppercase tracking-wider">Persyaratan Berkas</h3>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 font-sans">
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span>Scan/Foto Ijazah terakhir atau Surat Keterangan Lulus (SKL) SMA/SMK/MA sederajat.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span>Scan Rapor asli dari semester 1 sampai 5.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span>Pas foto formal berwarna terbaru ukuran 3x4 (format digital JPG/PNG).</span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-250 shadow-sm">
                <div className="flex items-center gap-2 mb-2 text-emerald-900">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
                  <h4 className="font-black text-xs uppercase tracking-wider">Bebas Biaya PMB</h4>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed font-sans font-semibold">
                  Proses pendaftaran PMB online ini sepenuhnya gratis tanpa dipungut biaya formulir atau seleksi administratif apa pun.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-md">
                <h3 className="font-black text-xs text-slate-900 uppercase tracking-wider mb-3">Layanan Informasi</h3>
                <div className="space-y-3 font-sans">
                  <div className="flex items-center gap-2.5 text-xs text-slate-605">
                    <PhoneCall className="h-4 w-4 text-slate-400 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 block leading-none">WhatsApp Call Center</span>
                      <span className="text-[10px] text-slate-450 font-mono mt-1 block">+62 812-3456-7890</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-605">
                    <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-800 block leading-none">Email Akademik</span>
                      <span className="text-[10px] text-slate-450 font-mono mt-1 block">pmb@stimi-antaberanta.ac.id</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 shadow-lg p-6 text-center space-y-4">
            <div className="inline-flex p-3 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide leading-tight">Pendaftaran Berhasil</h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium leading-relaxed font-sans">
                Terima kasih telah mendaftar di STIMI. Harap simpan dan salin Nomor Pendaftaran di bawah untuk memantau status kelulusan Anda secara berkala.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between max-w-sm mx-auto">
              <div className="text-left">
                <span className="text-[9px] text-slate-400 block font-black uppercase tracking-wider font-sans">Nomor Pendaftaran</span>
                <span className="text-base font-black text-slate-950 font-mono tracking-wider">{successData.registrationNumber}</span>
              </div>
              <button
                onClick={handleCopy}
                className={`p-2 rounded-lg border transition-all cursor-pointer ${
                  copied
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <Link
                to="/cek-status"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-lg text-xs uppercase tracking-wider transition-all font-sans cursor-pointer"
              >
                Periksa Status Kelulusan
              </Link>
              <Link to="/" className="text-xs text-blue-600 hover:underline font-sans font-bold">
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
