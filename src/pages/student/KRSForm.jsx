import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, AlertTriangle, CheckCircle, Loader2, Info } from 'lucide-react';
import API from '../../services/api';

export default function KRSForm() {
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const academicPeriod = 'Ganjil 2026/2027';

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get('/krs/courses');
        setCourses(response.data);
      } catch (err) {
        console.error(err);
        setError('Gagal memuat daftar mata kuliah.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleToggleCourse = (course) => {
    if (selectedCourses.some((c) => c.id === course.id)) {
      setSelectedCourses(selectedCourses.filter((c) => c.id !== course.id));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const totalSKS = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
  const isOverLimit = totalSKS > 24;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedCourses.length === 0 || isOverLimit) return;

    setSubmitting(true);
    setError(null);
    setSuccess(null);

    const courseIds = selectedCourses.map((c) => c.id);

    try {
      const response = await API.post('/krs/submit', {
        courseIds,
        academicPeriod,
      });
      setSuccess(response.data.message);
      setSelectedCourses([]);
      setTimeout(() => {
        navigate('/riwayat-krs');
      }, 2000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal mengajukan KRS.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans text-gray-500">
        Memuat daftar mata kuliah...
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4 mb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 leading-tight">Kartu Rencana Studi (KRS)</h2>
              <p className="text-xs text-slate-500 mt-1 font-light">
                Pilih mata kuliah yang ingin Anda tempuh untuk periode akademik ini.
              </p>
            </div>
            <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-150 text-left sm:text-right shrink-0">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider font-sans">Periode Akademik</span>
              <span className="text-xs font-bold text-slate-800 font-mono">{academicPeriod}</span>
            </div>
          </div>

          {success && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 mb-4 font-sans">
              <CheckCircle className="h-4 w-4 shrink-0" />
              {success}
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold mb-4 font-sans">
              {error}
            </div>
          )}

          {/* Indikator SKS */}
          <div className={`p-3.5 rounded-xl border mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 transition-all ${
            isOverLimit
              ? 'bg-red-50/50 border-red-100 text-red-900'
              : 'bg-blue-50/50 border-blue-100 text-blue-900'
          }`}>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider block opacity-70 font-sans">Total SKS Terpilih</span>
              <span className="text-2xl font-black font-sans block mt-0.5">
                {totalSKS} <span className="text-sm font-bold opacity-60">/ 24 SKS</span>
              </span>
            </div>
            {isOverLimit && (
              <div className="flex items-center gap-1.5 text-xs text-red-700 font-bold font-sans">
                <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-red-650" />
                Jumlah SKS melebihi batas maksimum 24 SKS.
              </div>
            )}
          </div>
          {/* Panduan Pengisian KRS */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-4 text-xs text-slate-650 font-sans leading-relaxed">
            <h4 className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Info className="h-4 w-4 text-blue-600 shrink-0" />
              Aturan Pengisian KRS Online:
            </h4>
            <ul className="list-disc pl-4 space-y-1 mt-1 text-[11px] text-slate-500">
              <li>Pilih mata kuliah sesuai paket semester atau setelah berkonsultasi dengan Dosen Wali.</li>
              <li>Batas kredit maksimal yang diperkenankan untuk semester ini adalah <strong>24 SKS</strong>.</li>
              <li>Pengajuan KRS yang telah dikirim tidak bisa dibatalkan/diubah mandiri melainkan wajib melalui Admin Akademik.</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                  <tr>
                    <th className="px-4 py-3 w-12 text-center font-sans">Pilih</th>
                    <th className="px-4 py-3 font-sans">Kode</th>
                    <th className="px-4 py-3 font-sans">Mata Kuliah</th>
                    <th className="px-4 py-3 text-center font-sans">SKS</th>
                    <th className="px-4 py-3 text-center font-sans">Semester</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {courses.map((course) => {
                    const isSelected = selectedCourses.some((c) => c.id === course.id);
                    return (
                      <tr
                        key={course.id}
                        className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                          isSelected ? 'bg-blue-50/30' : ''
                        }`}
                        onClick={() => handleToggleCourse(course)}
                      >
                        <td className="px-4 py-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleCourse(course)}
                            className="h-3.5 w-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                        </td>
                        <td className="px-4 py-3.5 font-mono font-bold text-slate-650">{course.code}</td>
                        <td className="px-4 py-3.5 font-bold text-slate-800">{course.name}</td>
                        <td className="px-4 py-3.5 text-center font-bold text-slate-900 font-sans">{course.credits}</td>
                        <td className="px-4 py-3.5 text-center text-slate-500 font-medium font-sans">Sem. {course.semesterLevel}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-lg transition-all text-xs font-sans cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={submitting || selectedCourses.length === 0 || isOverLimit}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition-all duration-200 disabled:opacity-50 hover:scale-[1.01] flex items-center gap-1.5 text-xs font-sans cursor-pointer uppercase tracking-wider"
              >
                {submitting ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : <BookOpen className="h-4.5 w-4.5" />}
                Ajukan KRS
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
