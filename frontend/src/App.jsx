import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MenuPage from './pages/MenuPage';
import ComplaintsPage from './pages/ComplaintsPage';
import MaintenancePage from './pages/MaintenancePage';
import RoomChangePage from './pages/RoomChangePage';
import RoomSearchPage from './pages/RoomSearchPage';
import FeeTrackingPage from './pages/FeeTrackingPage';
import StudentReportsPage from './pages/StudentReportsPage';
import InventoryPage from './pages/InventoryPage';
import VisitorLogPage from './pages/VisitorLogPage';
import Layout from './components/Layout';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} />;
  }

  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Student Routes */}
      <Route path="/student" element={
        <ProtectedRoute allowedRole="student">
          <Layout role="student" />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="dashboard" />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="room-change" element={<RoomChangePage />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRole="admin">
          <Layout role="admin" />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="dashboard" />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="room-search" element={<RoomSearchPage />} />
        <Route path="fee-tracking" element={<FeeTrackingPage />} />
        <Route path="reports" element={<StudentReportsPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="visitors" element={<VisitorLogPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;