import React, { useEffect, useState } from 'react';
import { FileText, CheckCircle2, Clock, Calendar, Printer } from 'lucide-react';
import API from '../../services/api';

export default function KRSHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await API.get('/krs/history');
        setHistory(response.data);
      } catch (err) {
        console.error(err);
        setError('Gagal memuat riwayat KRS Anda.');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-xs font-sans">
            <CheckCircle2 className="h-3 w-3" /> Disetujui
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-bold text-xs font-sans">
            <Clock className="h-3 w-3 animate-pulse" /> Pending
          </span>
        );
    }
  };

  const handlePrintKRS = (period, items) => {
    const printWindow = window.open('', '_blank');
    const studentInfo = JSON.parse(localStorage.getItem('user') || '{}');
    const studentName = studentInfo.studentProfile?.fullName || 'Mahasiswa Baru';
    const studentNIM = studentInfo.studentProfile?.nim || 'Belum Ada NIM';
    const studentProdi = studentInfo.studentProfile?.program || '-';

    const rowsHtml = items.map(item => `
      <tr>
        <td style="border: 1px solid #ddd; padding: 8px; font-family: monospace;">${item.course.code}</td>
        <td style="border: 1px solid #ddd; padding: 8px;">${item.course.name}</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${item.course.credits}</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">Semester ${item.course.semesterLevel}</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: center; font-weight: bold; color: ${item.status === 'APPROVED' ? '#059669' : '#d97706'}">${item.status}</td>
      </tr>
    `).join('');

    const totalCredits = items.reduce((sum, item) => sum + item.course.credits, 0);

    printWindow.document.write(`
      <html>
        <head>
          <title>KRS_${studentNIM}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #333; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 3px double #333; padding-bottom: 10px; }
            .header h1 { margin: 0; font-size: 24px; }
            .header h2 { margin: 5px 0 0; font-size: 14px; font-weight: normal; color: #666; }
            .meta { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 14px; }
            .meta table { border: none; }
            .meta td { padding: 3px 10px 3px 0; }
            table.data { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
            table.data th { background: #f3f4f6; border: 1px solid #ddd; padding: 10px; text-align: left; }
            .footer { margin-top: 50px; display: flex; justify-content: space-between; font-size: 14px; }
            .sig { text-align: center; width: 200px; }
            .sig-space { height: 70px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>KARTU RENCANA STUDI (KRS)</h1>
            <h2>SEKOLAH TINGGI ILMU MANAJEMEN INFORMATIKA (STIMI) ANTA BERANTA</h2>
          </div>
          <div class="meta">
            <table>
              <tr><td><strong>Nama</strong></td><td>: ${studentName}</td></tr>
              <tr><td><strong>NIM</strong></td><td>: ${studentNIM}</td></tr>
              <tr><td><strong>Program Studi</strong></td><td>: ${studentProdi}</td></tr>
            </table>
            <table>
              <tr><td><strong>Periode</strong></td><td>: ${period}</td></tr>
              <tr><td><strong>Total SKS</strong></td><td>: ${totalCredits} SKS</td></tr>
              <tr><td><strong>Tanggal Cetak</strong></td><td>: ${new Date().toLocaleDateString('id-ID')}</td></tr>
            </table>
          </div>
          <table class="data">
            <thead>
              <tr>
                <th>KODE</th>
                <th>MATA KULIAH</th>
                <th style="text-align: center;">SKS</th>
                <th style="text-align: center;">SEMESTER</th>
                <th style="text-align: center;">STATUS</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
          <div class="footer">
            <div class="sig">
              <p>Menyetujui,</p>
              <p>Dosen Wali</p>
              <div class="sig-space"></div>
              <p>___________________</p>
            </div>
            <div class="sig">
              <p>Anta Beranta, ${new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}</p>
              <p>Mahasiswa Yang Bersangkutan</p>
              <div class="sig-space"></div>
              <p><strong>${studentName}</strong></p>
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center text-sm font-sans text-gray-500">
        Memuat riwayat KRS...
      </div>
    );
  }

  // Group by academic period
  const periods = history.reduce((groups, item) => {
    const period = item.academicPeriod;
    if (!groups[period]) {
      groups[period] = [];
    }
    groups[period].push(item);
    return groups;
  }, {});

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-4">
            <div className="bg-indigo-600 p-2 rounded-lg text-white shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 font-sans leading-tight">Riwayat Kartu Rencana Studi</h2>
              <p className="text-xs text-slate-500 mt-1 font-light">
                Daftar pengajuan mata kuliah Anda beserta status persetujuan dari Bagian Akademik.
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold font-sans mb-4">
              {error}
            </div>
          )}

          {Object.keys(periods).length === 0 ? (
            <div className="text-center py-8 text-slate-400 font-sans text-xs">
              Belum ada riwayat pengajuan KRS untuk akun Anda.
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(periods).map(([period, items]) => {
                const totalCredits = items.reduce((sum, item) => sum + item.course.credits, 0);
                return (
                  <div key={period} className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 gap-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="font-bold text-slate-900 text-xs font-mono">{period}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-slate-500 font-sans uppercase tracking-wider">
                          Total SKS: <span className="text-slate-800 text-xs font-black font-sans">{totalCredits} SKS</span>
                        </span>
                        <button
                          onClick={() => handlePrintKRS(period, items)}
                          className="px-2.5 py-1 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-[10px] rounded-lg transition-all flex items-center gap-1 cursor-pointer uppercase tracking-wider shadow-sm"
                        >
                          <Printer className="h-3.5 w-3.5 text-slate-500 shrink-0" /> Cetak KRS
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
                      <table className="min-w-full divide-y divide-slate-200 text-xs md:text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-semibold text-left">
                          <tr>
                            <th className="px-4 py-3 font-sans">Kode</th>
                            <th className="px-4 py-3 font-sans">Mata Kuliah</th>
                            <th className="px-4 py-3 text-center font-sans">SKS</th>
                            <th className="px-4 py-3 text-center font-sans">Semester</th>
                            <th className="px-4 py-3 text-center font-sans">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                          {items.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/50">
                              <td className="px-4 py-3 font-mono font-bold text-slate-600">{item.course.code}</td>
                              <td className="px-4 py-3 font-bold text-slate-800">{item.course.name}</td>
                              <td className="px-4 py-3 text-center font-bold text-slate-900 font-sans">{item.course.credits}</td>
                              <td className="px-4 py-3 text-center text-slate-500 font-sans">Sem. {item.course.semesterLevel}</td>
                              <td className="px-4 py-3 text-center">{getStatusBadge(item.status)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
