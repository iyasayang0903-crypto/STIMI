import React, { useEffect, useState } from 'react';
import { Shield, ClipboardList, BookOpen, CheckCircle, XCircle, Clock, UserCheck, Search, Users, CheckSquare, Hourglass, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

export default function AdminDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [krsList, setKrsList] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('pmb'); // 'pmb', 'krs', 'students'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Filter pencarian
  const [pmbSearch, setPmbSearch] = useState('');
  const [krsSearch, setKrsSearch] = useState('');
  const [studentSearch, setStudentSearch] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [candidatesRes, krsRes, studentsRes] = await Promise.all([
        API.get('/admin/candidates'),
        API.get('/admin/krs-applications'),
        API.get('/admin/students'),
      ]);
      setCandidates(candidatesRes.data);
      setKrsList(krsRes.data);
      setStudents(studentsRes.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memuat data administrasi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReRegistration = async (id) => {
    setSuccess(null);
    setError(null);
    try {
      const response = await API.patch(`/admin/candidate/${id}/re-register`);
      setSuccess(response.data.message);
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal verifikasi daftar ulang.');
    }
  };

  const handleCandidateStatus = async (id, status) => {
    setSuccess(null);
    setError(null);
    try {
      const response = await API.patch(`/admin/candidate/${id}/status`, { status });
      setSuccess(response.data.message);
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal merubah status calon mahasiswa.');
    }
  };

  const handleApproveKRS = async (id) => {
    setSuccess(null);
    setError(null);
    try {
      const response = await API.patch(`/admin/krs-application/${id}/approve`);
      setSuccess(response.data.message);
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal menyetujui KRS.');
    }
  };

  const handleInputGrade = async (id, letterGrade) => {
    setSuccess(null);
    setError(null);
    try {
      const response = await API.post(`/admin/krs-application/${id}/grade`, { letterGrade });
      setSuccess(response.data.message);
      fetchData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Gagal menyimpan nilai.');
    }
  };

  const filteredCandidates = candidates.filter((c) =>
    c.fullName.toLowerCase().includes(pmbSearch.toLowerCase()) ||
    c.registrationNumber.toLowerCase().includes(pmbSearch.toLowerCase()) ||
    c.program.toLowerCase().includes(pmbSearch.toLowerCase())
  );

  const filteredKrs = krsList.filter((k) =>
    k.student.fullName.toLowerCase().includes(krsSearch.toLowerCase()) ||
    k.student.nim.includes(krsSearch) ||
    k.course.name.toLowerCase().includes(krsSearch.toLowerCase())
  );

  const filteredStudents = students.filter((s) =>
    s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.nim.includes(studentSearch) ||
    s.program.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const totalCandidates = candidates.length;
  const acceptedCandidates = candidates.filter(c => c.status === 'ACCEPTED').length;
  const pendingCandidates = candidates.filter(c => c.status === 'PENDING').length;
  const pendingKrsCount = krsList.filter(k => k.status === 'PENDING').length;

  if (loading && candidates.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans text-gray-500">
        Memuat panel admin...
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 font-sans text-left">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-5 text-white flex items-center gap-3.5 shadow-md">
          <div className="bg-amber-400 p-2 rounded-xl text-slate-955 shadow-md shadow-amber-400/10 shrink-0">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">Administrasi Kampus STIMI</h1>
            <p className="text-xs text-slate-400 mt-0.5 font-light">
              Persetujuan Pendaftaran Mahasiswa Baru (PMB) dan Verifikasi Kartu Rencana Studi (KRS).
            </p>
          </div>
        </div>

        {/* Statistik Dashboard Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600 shrink-0">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Total PMB</span>
              <span className="text-lg font-black text-slate-900 leading-none block mt-1">{totalCandidates}</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600 shrink-0">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">PMB Diterima</span>
              <span className="text-lg font-black text-slate-900 leading-none block mt-1">{acceptedCandidates}</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600 shrink-0">
              <Hourglass className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">PMB Pending</span>
              <span className="text-lg font-black text-slate-900 leading-none block mt-1">{pendingCandidates}</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 shrink-0">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">KRS Pending</span>
              <span className="text-lg font-black text-slate-900 leading-none block mt-1">{pendingKrsCount}</span>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-1 border-b border-slate-200 pb-px">
          <button
            onClick={() => setActiveTab('pmb')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all cursor-pointer ${
              activeTab === 'pmb'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <ClipboardList className="h-4 w-4" /> Pendaftaran PMB ({candidates.length})
          </button>
          <button
            onClick={() => setActiveTab('krs')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all cursor-pointer ${
              activeTab === 'krs'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <BookOpen className="h-4 w-4" /> Persetujuan KRS ({krsList.length})
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all cursor-pointer ${
              activeTab === 'students'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <UserCheck className="h-4 w-4" /> Data Mahasiswa ({students.length})
          </button>
        </div>

        {success && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 font-sans">
            <CheckCircle className="h-4 w-4 shrink-0" />
            {success}
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold font-sans">
            {error}
          </div>
        )}

        {/* PMB Section */}
        {activeTab === 'pmb' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-5 space-y-4">
            {/* Search Filter */}
            <div className="flex max-w-sm gap-2 border border-slate-200 rounded-lg px-3 py-2 bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <Search className="h-4 w-4 text-gray-400 self-center" />
              <input
                type="text"
                placeholder="Cari nama, nomor pendaftaran, prodi..."
                value={pmbSearch}
                onChange={(e) => setPmbSearch(e.target.value)}
                className="flex-1 focus:outline-none text-xs font-sans bg-transparent"
              />
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                  <tr>
                    <th className="px-4 py-3 font-sans">Nomor Reg</th>
                    <th className="px-4 py-3 font-sans">Calon Mahasiswa</th>
                    <th className="px-4 py-3 font-sans">Asal Sekolah</th>
                    <th className="px-4 py-3 font-sans">Program Pilihan</th>
                    <th className="px-4 py-3 text-center font-sans">Status</th>
                    <th className="px-4 py-3 text-center font-sans">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {filteredCandidates.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-4 py-6 text-center text-slate-400 font-sans text-xs">
                        Tidak ada pendaftar PMB yang cocok.
                      </td>
                    </tr>
                  ) : (
                    filteredCandidates.map((candidate) => (
                      <tr key={candidate.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-mono font-bold text-slate-600">{candidate.registrationNumber}</td>
                        <td className="px-4 py-3">
                          <span className="font-bold text-slate-900 block leading-tight">{candidate.fullName}</span>
                          <span className="text-[10px] text-slate-400 font-sans block mt-0.5">{candidate.email}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-600 font-medium font-sans">{candidate.originSchool}</td>
                        <td className="px-4 py-3 font-semibold text-slate-700 font-sans">{candidate.program}</td>
                        <td className="px-4 py-3 text-center">
                          {candidate.status === 'ACCEPTED' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold font-sans">
                              Diterima
                            </span>
                          ) : candidate.status === 'REJECTED' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold font-sans">
                              Ditolak
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold font-sans">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {candidate.status === 'PENDING' ? (
                            <div className="flex justify-center gap-1.5">
                              <button
                                onClick={() => handleCandidateStatus(candidate.id, 'ACCEPTED')}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded transition-all shadow-sm font-sans cursor-pointer uppercase tracking-wider"
                              >
                                Terima
                              </button>
                              <button
                                onClick={() => handleCandidateStatus(candidate.id, 'REJECTED')}
                                className="px-2.5 py-1 bg-red-650 hover:bg-red-750 text-white font-bold text-[10px] rounded transition-all shadow-sm font-sans cursor-pointer uppercase tracking-wider"
                              >
                                Tolak
                              </button>
                            </div>
                          ) : candidate.status === 'ACCEPTED' && !candidate.isReRegistered ? (
                            <button
                              onClick={() => handleReRegistration(candidate.id)}
                              className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded transition-all shadow-sm font-sans cursor-pointer uppercase tracking-wider"
                            >
                              Verifikasi Daftar Ulang
                            </button>
                          ) : candidate.status === 'ACCEPTED' && candidate.isReRegistered ? (
                            <span className="text-[10px] text-emerald-600 font-bold font-sans">Sudah Daftar Ulang</span>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-medium font-sans">Telah Diproses</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* KRS Section */}
        {activeTab === 'krs' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-5 space-y-4">
            {/* Search Filter */}
            <div className="flex max-w-sm gap-2 border border-slate-200 rounded-lg px-3 py-2 bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <Search className="h-4 w-4 text-gray-400 self-center" />
              <input
                type="text"
                placeholder="Cari nama, NIM, nama mata kuliah..."
                value={krsSearch}
                onChange={(e) => setKrsSearch(e.target.value)}
                className="flex-1 focus:outline-none text-xs font-sans bg-transparent"
              />
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                  <tr>
                    <th className="px-4 py-3 font-sans">NIM</th>
                    <th className="px-4 py-3 font-sans">Mahasiswa</th>
                    <th className="px-4 py-3 font-sans">Kode MK</th>
                    <th className="px-4 py-3 font-sans">Mata Kuliah</th>
                    <th className="px-4 py-3 text-center font-sans">SKS</th>
                    <th className="px-4 py-3 text-center font-sans">Periode</th>
                    <th className="px-4 py-3 text-center font-sans">Status</th>
                    <th className="px-4 py-3 text-center font-sans">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {filteredKrs.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-4 py-6 text-center text-slate-400 font-sans text-xs">
                        Tidak ada pengajuan KRS yang cocok.
                      </td>
                    </tr>
                  ) : (
                    filteredKrs.map((krs) => (
                      <tr key={krs.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-mono font-bold text-slate-600">{krs.student.nim}</td>
                        <td className="px-4 py-3 font-bold text-slate-800 leading-tight">{krs.student.fullName}</td>
                        <td className="px-4 py-3 font-mono font-semibold text-slate-500">{krs.course.code}</td>
                        <td className="px-4 py-3 font-bold text-slate-800 leading-tight">{krs.course.name}</td>
                        <td className="px-4 py-3 text-center font-bold text-slate-900 font-sans">{krs.course.credits}</td>
                        <td className="px-4 py-3 text-center font-semibold text-slate-500 font-mono">{krs.academicPeriod}</td>
                        <td className="px-4 py-3 text-center font-sans">
                          {krs.status === 'APPROVED' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                              Disetujui
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-center">
                          {krs.status === 'PENDING' ? (
                            <button
                              onClick={() => handleApproveKRS(krs.id)}
                              className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded transition-all shadow-sm font-sans cursor-pointer uppercase tracking-wider"
                            >
                              Setujui
                            </button>
                          ) : (
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[10px] text-slate-400 font-medium font-sans">Disetujui</span>
                              <select 
                                className="text-[10px] border border-slate-300 rounded px-1 py-0.5 bg-slate-50 cursor-pointer"
                                onChange={(e) => handleInputGrade(krs.id, e.target.value)}
                                defaultValue={krs.grade?.letterGrade || ""}
                              >
                                <option value="" disabled>Input Nilai</option>
                                <option value="A">A (4.0)</option>
                                <option value="B+">B+ (3.5)</option>
                                <option value="B">B (3.0)</option>
                                <option value="C+">C+ (2.5)</option>
                                <option value="C">C (2.0)</option>
                                <option value="D">D (1.0)</option>
                                <option value="E">E (0.0)</option>
                              </select>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Data Mahasiswa Section */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-5 space-y-4">
            <div className="flex max-w-sm gap-2 border border-slate-200 rounded-lg px-3 py-2 bg-slate-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <Search className="h-4 w-4 text-gray-400 self-center" />
              <input
                type="text"
                placeholder="Cari nama, NIM, prodi..."
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                className="flex-1 focus:outline-none text-xs font-sans bg-transparent"
              />
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
              <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                  <tr>
                    <th className="px-4 py-3 font-sans">NIM</th>
                    <th className="px-4 py-3 font-sans">Nama Lengkap</th>
                    <th className="px-4 py-3 font-sans">Program Studi</th>
                    <th className="px-4 py-3 font-sans text-center">Status Akun</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-4 py-6 text-center text-slate-400 font-sans text-xs">
                        Tidak ada data mahasiswa yang cocok.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-mono font-bold text-slate-600">{student.nim}</td>
                        <td className="px-4 py-3 font-bold text-slate-800 leading-tight">{student.fullName}</td>
                        <td className="px-4 py-3 font-semibold text-slate-700 font-sans">{student.program}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                            Aktif
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
