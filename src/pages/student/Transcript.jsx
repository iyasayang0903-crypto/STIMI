import React, { useEffect, useState } from 'react';
import { BookOpen, UserCheck, ShieldCheck, Printer, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';

export default function Transcript() {
  const [grades, setGrades] = useState([]);
  const [gpaData, setGpaData] = useState({ gpa: '0.00', totalCredits: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [gradesRes, gpaRes] = await Promise.all([
          API.get('/grade/grades'),
          API.get('/grade/gpa')
        ]);
        setGrades(gradesRes.data);
        setGpaData(gpaRes.data);
      } catch (err) {
        console.error(err);
        setError('Gagal memuat transkrip nilai.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans text-gray-500">
        Memuat transkrip...
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider">
          <ArrowLeft className="h-4 w-4" /> Kembali ke Dashboard
        </Link>
        
        {/* Header Transkrip */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl border border-indigo-100">
              <BookOpen className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Transkrip Nilai Akademik</h1>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">STIMI Anta Beranta</p>
            </div>
          </div>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg shadow-sm text-xs uppercase tracking-wider transition-all"
          >
            <Printer className="h-4 w-4" /> Cetak Transkrip
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Info Mahasiswa & IPK */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <UserCheck className="h-8 w-8 text-blue-500/20 absolute -right-2 -bottom-2 scale-[3]" />
            <div className="relative z-10 w-full">
              <div className="flex justify-between items-end border-b border-slate-100 pb-2 mb-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Nama Mahasiswa</span>
                <span className="font-bold text-slate-900 text-sm">{user?.student?.fullName || '-'}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">NIM</span>
                <span className="font-mono font-bold text-slate-800 text-sm">{user?.student?.nim || '-'}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 rounded-2xl shadow-md text-white flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider block">Indeks Prestasi Kumulatif</span>
              <span className="text-3xl font-black block leading-none">{gpaData.gpa}</span>
            </div>
            <div className="text-right space-y-1">
              <span className="text-[10px] text-blue-200 font-bold uppercase tracking-wider block">Total SKS Diambil</span>
              <span className="text-xl font-black block leading-none">{gpaData.totalCredits} SKS</span>
            </div>
          </div>
        </div>

        {/* Tabel Nilai */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">Riwayat Mata Kuliah</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
              <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                <tr>
                  <th className="px-4 py-3 font-sans">Kode MK</th>
                  <th className="px-4 py-3 font-sans">Mata Kuliah</th>
                  <th className="px-4 py-3 text-center font-sans">SKS</th>
                  <th className="px-4 py-3 text-center font-sans">Periode</th>
                  <th className="px-4 py-3 text-center font-sans">Nilai Huruf</th>
                  <th className="px-4 py-3 text-center font-sans">Bobot</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {grades.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-slate-400 font-sans text-xs">
                      Belum ada mata kuliah yang diselesaikan.
                    </td>
                  </tr>
                ) : (
                  grades.map((cr) => (
                    <tr key={cr.id} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-mono font-bold text-slate-600">{cr.course.code}</td>
                      <td className="px-4 py-3 font-bold text-slate-800 leading-tight">{cr.course.name}</td>
                      <td className="px-4 py-3 text-center font-bold text-slate-900 font-sans">{cr.course.credits}</td>
                      <td className="px-4 py-3 text-center font-semibold text-slate-500 font-mono">{cr.academicPeriod}</td>
                      <td className="px-4 py-3 text-center font-black text-blue-600 font-sans text-base">
                        {cr.grade ? cr.grade.letterGrade : '-'}
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-slate-700 font-sans">
                        {cr.grade ? cr.grade.gradePoint.toFixed(1) : '-'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </div>
  );
}
