import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogOut, User, BookOpen, Shield, ClipboardList, LayoutDashboard, FileText } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
      isActive(path)
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-gray-600 hover:bg-gray-150 hover:text-gray-900'
    }`;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-200 px-4 py-2 md:py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand/Logo */}
        <Link to="/" className="flex items-center gap-1.5 group shrink-0">
          <div className="bg-gradient-to-tr from-blue-700 to-indigo-600 p-1.5 rounded-lg text-white shadow-md group-hover:scale-105 transition-transform duration-200">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="text-left">
            <span className="font-extrabold text-base tracking-tight text-gray-900 block leading-tight">
              STIMI
            </span>
            <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase block -mt-0.5 font-sans">
              Anta Beranta
            </span>
          </div>
        </Link>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
          {/* Rute Publik */}
          {(!token || !['STUDENT', 'ADMIN'].includes(user.role)) && (
            <>
              <Link to="/" className={linkClass('/')}>
                Beranda
              </Link>
              <Link to="/pmb" className={linkClass('/pmb')}>
                <ClipboardList className="h-3.5 w-3.5" /> PMB
              </Link>
              <Link to="/cek-status" className={linkClass('/cek-status')}>
                Cek Status
              </Link>
              <Link
                to="/login"
                className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-700 to-indigo-600 text-white text-xs font-bold rounded-md shadow-sm hover:from-blue-800 hover:to-indigo-700 transition-all duration-200 hover:scale-[1.01]"
              >
                Login Portal
              </Link>
            </>
          )}

          {/* Rute Mahasiswa */}
          {token && user.role === 'STUDENT' && (
            <>
              <Link to="/dashboard" className={linkClass('/dashboard')}>
                <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
              </Link>
              <Link to="/krs" className={linkClass('/krs')}>
                <BookOpen className="h-3.5 w-3.5" /> Isi KRS
              </Link>
              <Link to="/riwayat-krs" className={linkClass('/riwayat-krs')}>
                <FileText className="h-3.5 w-3.5" /> Riwayat
              </Link>
              <Link to="/transcript" className={linkClass('/transcript')}>
                <BookOpen className="h-3.5 w-3.5" /> Transkrip
              </Link>
              <div className="h-4 w-px bg-gray-200 mx-1 hidden sm:block" />
              <div className="flex items-center gap-1.5 mr-1 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <div className="bg-blue-100 p-1 rounded-full text-blue-700">
                  <User className="h-3 w-3" />
                </div>
                <span className="text-[10px] font-bold text-gray-700 max-w-[100px] truncate font-sans">
                  {user.studentProfile?.fullName || 'Maba'}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-md transition-all duration-200"
              >
                <LogOut className="h-3.5 w-3.5" /> Keluar
              </button>
            </>
          )}

          {/* Rute Admin */}
          {token && user.role === 'ADMIN' && (
            <>
              <Link to="/admin/dashboard" className={linkClass('/admin/dashboard')}>
                <Shield className="h-3.5 w-3.5" /> Panel Admin
              </Link>
              <div className="h-4 w-px bg-gray-200 mx-1 hidden sm:block" />
              <div className="flex items-center gap-1.5 mr-1 bg-amber-50 px-2 py-1 rounded-md border border-amber-100">
                <div className="bg-amber-150 p-1 rounded-full text-amber-700">
                  <Shield className="h-3 w-3" />
                </div>
                <span className="text-[10px] font-bold text-gray-700 font-sans">Admin</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-md transition-all duration-200"
              >
                <LogOut className="h-3.5 w-3.5" /> Keluar
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
