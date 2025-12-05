import React, { useEffect, useState } from 'react';
import { User, CreditCard, AlertCircle, Wrench, BarChart3, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    paid_students: 0,
    unpaid_students: 0,
    pending_complaints: 0,
    pending_maintenance: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Constants for hostel capacity
  const TOTAL_ROOMS = 15;
  const CAPACITY_PER_ROOM = 3;
  const TOTAL_HOSTEL_CAPACITY = TOTAL_ROOMS * CAPACITY_PER_ROOM; // 45 students

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      
      const response = await fetch('http://localhost:5000/api/admin/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      } else {
        throw new Error('Failed to fetch dashboard stats');
      }
    } catch (err) {
      console.error("Error fetching dashboard stats", err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const occupancyRate = Math.round((stats.total_students / TOTAL_HOSTEL_CAPACITY) * 100);
  const availableBeds = TOTAL_HOSTEL_CAPACITY - stats.total_students;

  const statCards = [
    {
      title: 'Total Students',
      value: stats.total_students,
      icon: Users,
      color: 'bg-blue-500',
      change: `${stats.total_students} / ${TOTAL_HOSTEL_CAPACITY} beds occupied`
    },
    {
      title: 'Occupancy Rate',
      value: `${occupancyRate}%`,
      icon: BarChart3,
      color: 'bg-indigo-500',
      change: `${availableBeds} beds available`
    },
    {
      title: 'Fee Paid',
      value: stats.paid_students,
      icon: CreditCard,
      color: 'bg-green-500',
      change: `${Math.round((stats.paid_students / (stats.total_students || 1)) * 100)}% paid`
    },
    {
      title: 'Pending Complaints',
      value: stats.pending_complaints,
      icon: AlertCircle,
      color: 'bg-yellow-500',
      change: 'Requires attention'
    },
    {
      title: 'Pending Maintenance',
      value: stats.pending_maintenance,
      icon: Wrench,
      color: 'bg-purple-500',
      change: 'Needs action'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <div className="text-center py-8">
          <BarChart3 className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-700 mb-2">Error Loading Dashboard</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchDashboardStats} 
            className="btn btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs sm:text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-2 sm:p-3 rounded-lg`}>
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        ))}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            onClick={() => navigate('/admin/room-search')} 
            className="card hover:border-blue-200 hover:bg-blue-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <Users size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Room Search</h4>
            <p className="text-sm text-gray-600">Find students by room</p>
          </button>

          <button 
            onClick={() => navigate('/admin/complaints')} 
            className="card hover:border-red-200 hover:bg-red-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <AlertCircle size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Manage Complaints</h4>
            <p className="text-sm text-gray-600">View and resolve issues</p>
          </button>

          <button 
            onClick={() => navigate('/admin/maintenance')} 
            className="card hover:border-purple-200 hover:bg-purple-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
              <Wrench size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Manage Maintenance</h4>
            <p className="text-sm text-gray-600">Handle repair requests</p>
          </button>

          <button 
            onClick={() => navigate('/admin/menu')} 
            className="card hover:border-green-200 hover:bg-green-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
              <User size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Menu Management</h4>
            <p className="text-sm text-gray-600">Update weekly menu</p>
          </button>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Fee Payment Status</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart visualization would go here
          </div>
        </div>
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Overview</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            Chart visualization would go here
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;