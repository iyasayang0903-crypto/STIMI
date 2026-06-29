import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen, ShieldCheck, CheckCircle } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-left">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-16 px-4 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.15),transparent_60%)]" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
              <span className="flex h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              Penerimaan Mahasiswa Baru 2026/2027 Telah Dibuka
            </div>
            <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Bentuk Masa Depanmu Bersama <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">STIMI Anta Beranta</span>
            </h1>
            <p className="text-sm md:text-base text-slate-350 max-w-xl font-light">
              Pendidikan manajemen dan teknologi informasi berkualitas tinggi. Daftarkan diri Anda secara daring sekarang dan wujudkan impian karier profesional Anda.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/pmb"
                className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold text-sm rounded-lg shadow-md hover:scale-[1.01] hover:from-amber-600 hover:to-amber-505 transition-all duration-205"
              >
                Daftar Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cek-status"
                className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg border border-slate-750 transition-all duration-205"
              >
                Cek Status PMB
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full blur-2xl" />
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
                <div className="bg-amber-400/10 p-1.5 rounded-lg text-amber-400">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Program Studi Unggulan</h3>
                  <p className="text-[10px] text-slate-455">Pilihan program studi masa kini</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  { title: 'S1 Manajemen Informatika', desc: 'Fokus pada tata kelola data & infrastruktur IT modern.' },
                  { title: 'S1 Teknik Informatika', desc: 'Fokus pada rekayasa perangkat lunak & pemrograman.' },
                  { title: 'S1 Sistem Informasi', desc: 'Integrasi proses bisnis dengan solusi teknologi inovatif.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-xs text-slate-100">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-10 px-4 max-w-7xl mx-auto w-full grid md:grid-cols-3 gap-6">
        {[
          {
            title: 'Kurikulum Relevan',
            desc: 'Kurikulum yang diselaraskan dengan kebutuhan industri digital modern untuk mempersiapkan lulusan siap kerja.',
            icon: BookOpen,
            color: 'text-blue-600 bg-blue-50 border-blue-100',
          },
          {
            title: 'Akreditasi Unggul',
            desc: 'Program studi terakreditasi nasional dengan jaminan mutu pendidikan tinggi yang konsisten dan terpercaya.',
            icon: ShieldCheck,
            color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
          },
          {
            title: 'Fasilitas Modern',
            desc: 'Dukungan lab komputer modern, perpustakaan digital, serta sistem portal akademik terintegrasi untuk mahasiswa.',
            icon: GraduationCap,
            color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
          },
        ].map((feat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className={`inline-flex p-2 rounded-lg border ${feat.color} mb-3.5`}>
              <feat.icon className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-1.5">{feat.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">{feat.desc}</p>
          </div>
        ))}
      </section>

      {/* Registration Steps Section */}
      <section className="py-10 px-4 bg-slate-100 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">Alur Pendaftaran Mahasiswa Baru</h2>
            <p className="text-xs text-slate-500 mt-1 font-light">
              Prosedur mudah dan cepat untuk bergabung menjadi bagian dari civitas akademika STIMI Anta Beranta.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            {[
              { step: '01', title: 'Isi Formulir', desc: 'Isi data diri dan pilih program studi pada form online PMB.' },
              { step: '02', title: 'Simpan Nomor Registrasi', desc: 'Dapatkan nomor pendaftaran unik untuk memantau proses seleksi.' },
              { step: '03', title: 'Verifikasi Admin', desc: 'Tim administrasi akan memvalidasi data Anda dalam waktu 1x24 jam.' },
              { step: '04', title: 'Dapatkan NIM', desc: 'Cek status Anda, jika diterima, dapatkan NIM & default password untuk login portal.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative">
                <span className="text-3xl font-black text-blue-100 absolute right-4 top-2 select-none">{item.step}</span>
                <h3 className="font-bold text-sm text-slate-900 mb-1 z-10 relative">{item.title}</h3>
                <p className="text-xs text-slate-550 leading-relaxed z-10 relative font-sans">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">Apa Kata Alumni?</h2>
          <p className="text-xs text-slate-500 mt-1 font-light">
            Pengalaman nyata alumni STIMI Anta Beranta yang kini berkiprah di berbagai industri nasional.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Ari Wibowo',
              role: 'Software Engineer di GoTo Group',
              quote: 'Kurikulum TI di STIMI sangat relevan dengan industri. Dosen-dosennya praktisi berpengalaman dan fasilitas labnya mumpuni.',
              avatar: 'AW'
            },
            {
              name: 'Dewi Lestari',
              role: 'IT Business Analyst di Telkom Indonesia',
              quote: 'Portal akademik dan sistem KRS mandiri di STIMI sangat memudahkan mahasiswa. Pengalaman belajar yang transparan dan efisien.',
              avatar: 'DL'
            },
            {
              name: 'Rudi Hartono',
              role: 'Product Manager di Bukalapak',
              quote: 'Pembelajaran manajemen informatika memberi saya bekal yang solid dalam mengelola produk berbasis teknologi modern.',
              avatar: 'RH'
            }
          ].map((testi, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <p className="text-xs text-slate-600 leading-relaxed italic font-sans mb-4">"{testi.quote}"</p>
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center font-sans">
                  {testi.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900 leading-tight">{testi.name}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold font-sans mt-0.5">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">FAQ / Pertanyaan Umum</h2>
            <p className="text-xs text-slate-500 mt-1 font-light">
              Temukan jawaban cepat untuk pertanyaan-pertanyaan yang sering ditanyakan mengenai sistem akademik.
            </p>
          </div>
          <div className="space-y-3">
            {[
              {
                q: 'Bagaimana cara mendaftar PMB?',
                a: 'Anda cukup mengklik tombol "Daftar Sekarang" di beranda atau masuk ke menu PMB, lalu isi data diri secara lengkap pada formulir online yang disediakan.'
              },
              {
                q: 'Berapa lama proses verifikasi berkas PMB oleh Admin?',
                a: 'Proses verifikasi berkas pendaftaran dilakukan maksimal dalam 1x24 jam kerja. Anda bisa memeriksa status penerimaan Anda secara berkala di halaman "Cek Status".'
              },
              {
                q: 'Berapa batas maksimal SKS saat pengisian KRS?',
                a: 'Setiap mahasiswa diperbolehkan mengambil mata kuliah maksimal hingga 24 SKS pada setiap semester akademik.'
              },
              {
                q: 'Bagaimana cara mendapatkan NIM dan password login portal?',
                a: 'Apabila status pendaftaran PMB Anda telah disetujui (ACCEPTED) oleh admin, NIM dan password default Anda akan otomatis digenerate dan dapat dilihat langsung pada halaman "Cek Status" menggunakan nomor registrasi Anda.'
              }
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-xl border border-slate-200 p-4 [&_summary::-webkit-details-marker]:hidden cursor-pointer transition-all duration-200">
                <summary className="flex items-center justify-between gap-1.5 focus:outline-none">
                  <h3 className="font-bold text-xs text-slate-900 font-sans">{faq.q}</h3>
                  <span className="shrink-0 rounded-full bg-slate-50 p-1 text-slate-900 group-open:rotate-180 transition-transform duration-200">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed font-sans border-t border-slate-100 pt-2">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
