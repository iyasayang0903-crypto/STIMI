import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Halaman Publik
import LandingPage from './pages/public/LandingPage';
import PMBForm from './pages/public/PMBForm';
import StatusCheck from './pages/public/StatusCheck';
import Login from './pages/student/Login';

// Halaman Mahasiswa
import Dashboard from './pages/student/Dashboard';
import KRSForm from './pages/student/KRSForm';
import KRSHistory from './pages/student/KRSHistory';
import Transcript from './pages/student/Transcript';
import ChangePassword from './pages/student/ChangePassword';

// Halaman Admin
import AdminDashboard from './pages/admin/AdminDashboard';

// Wrapper untuk Rute Terproteksi
function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // Redirect ke dashboard yang sesuai jika role salah
    if (user.role === 'ADMIN') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user.role === 'STUDENT') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-1 w-full max-w-none">
          <Routes>
            {/* Rute Publik */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/pmb" element={<PMBForm />} />
            <Route path="/cek-status" element={<StatusCheck />} />
            <Route path="/login" element={<Login />} />

            {/* Rute Mahasiswa Terproteksi */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute role="STUDENT">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/krs"
              element={
                <ProtectedRoute role="STUDENT">
                  <KRSForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/riwayat-krs"
              element={
                <ProtectedRoute role="STUDENT">
                  <KRSHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/transcript"
              element={
                <ProtectedRoute role="STUDENT">
                  <Transcript />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ganti-password"
              element={
                <ProtectedRoute role="STUDENT">
                  <ChangePassword />
                </ProtectedRoute>
              }
            />

            {/* Rute Admin Terproteksi */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Mengarahkan Rute Tak Dikenal ke Beranda */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
