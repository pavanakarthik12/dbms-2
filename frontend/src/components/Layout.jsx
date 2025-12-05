import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Utensils,
  Wrench,
  MessageSquare,
  LogOut,
  Search,
  Home,
  IndianRupee,
  FileText,
  Package,
  Users,
  Menu,
  X
} from 'lucide-react';

const Layout = ({ role }) => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const studentLinks = [
    { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/student/maintenance', icon: Wrench, label: 'Maintenance Requests' },
    { path: '/student/complaints', icon: MessageSquare, label: 'Complaints' },
    { path: '/student/room-change', icon: Home, label: 'Room Change Request' },
    { path: '/student/menu', icon: Utensils, label: 'Weekly Mess Menu' },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/room-search', icon: Search, label: 'Room Search' },
    { path: '/admin/fee-tracking', icon: IndianRupee, label: 'Fee Tracking' },
    { path: '/admin/reports', icon: FileText, label: 'Student Reports' },
    { path: '/admin/inventory', icon: Package, label: 'Inventory' },
    { path: '/admin/visitors', icon: Users, label: 'Visitor Log' },
    { path: '/admin/maintenance', icon: Wrench, label: 'Manage Maintenance' },
    { path: '/admin/complaints', icon: MessageSquare, label: 'Manage Complaints' },
    { path: '/admin/menu', icon: Utensils, label: 'Mess Menu Management' },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="/Vjit-logo2.png" 
              alt="VJIT Logo" 
              className="w-10 h-10 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg" style={{display: 'none'}}>
              VJ
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800 leading-tight">Vidya Jyothi</span>
              <span className="text-xs font-semibold text-gray-600 leading-tight">Hostel</span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 mt-[57px]"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`sidebar ${mobileMenuOpen ? 'mobile-sidebar-open' : 'mobile-sidebar-closed'}`}>
        <div className="flex items-center gap-3 mb-8 lg:flex hidden">
          <img 
            src="/Vjit-logo2.png" 
            alt="VJIT Logo" 
            className="w-14 h-14 object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-blue-900 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg" style={{display: 'none'}}>
            VJ
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-800 leading-tight">Vidya Jyothi</span>
            <span className="text-sm font-semibold text-gray-600 leading-tight">Hostel</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`nav-item ${isActive(link.path) ? 'active' : ''}`}
            >
              <link.icon size={20} />
              <span className="text-sm lg:text-base">{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-gray-200 pt-4 mt-auto">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-primary-700 font-bold text-lg">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-gray-900 truncate">{user?.username}</p>
              <p className="text-xs text-gray-500 capitalize">{role}</p>
            </div>
          </div>
          <button
            onClick={() => {
              handleLogout();
              setMobileMenuOpen(false);
            }}
            className="nav-item w-full text-red-600 hover:bg-red-50"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-screen lg:ml-0">
        <div className="main-content pt-20 lg:pt-8">
          <header className="mb-6 lg:mb-8 animate-fade-in">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              {links.find(l => isActive(l.path))?.label || 'Dashboard'}
            </h1>
            <p className="text-sm lg:text-base text-gray-500">Welcome back, <span className="font-medium text-gray-700">{user?.username}</span></p>
          </header>
          <main className="animate-fade-in">
            <Outlet />
          </main>
          
          {/* Footer */}
          <footer className="mt-auto pt-8 pb-4 border-t border-gray-200">
            <div className="text-center">
              <p className="text-xs lg:text-sm text-gray-600">
                Developed by <span className="font-semibold text-primary-600">IT Branch</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Vidya Jyothi Institute of Technology © {new Date().getFullYear()}
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Layout;