import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, CreditCard, Home, Utensils, AlertCircle, Wrench, DoorOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [studentData, setStudentData] = useState(null);
  const [todaysSpecial, setTodaysSpecial] = useState('');
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        
        // Fetch student profile data
        const profileResponse = await fetch(`http://localhost:5000/api/student/profile/${user.id}`);
        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          setStudentData(profileData);
          
          // Fetch roommates if student has a room
          if (profileData.room_number) {
            const roommatesResponse = await fetch(`http://localhost:5000/api/student/roommates/${profileData.room_number}`);
            if (roommatesResponse.ok) {
              const roommatesData = await roommatesResponse.json();
              // Filter out the current student
              const filteredRoommates = roommatesData.filter(r => r.id !== profileData.id);
              setRoommates(filteredRoommates);
            }
          }
        } else {
          throw new Error('Failed to fetch profile data');
        }

        // Fetch Today's Special
        const specialResponse = await fetch('http://localhost:5000/api/menu/today');
        if (specialResponse.ok) {
          const specialData = await specialResponse.json();
          setTodaysSpecial(specialData.dish || 'Chicken Biryani');
        } else {
          setTodaysSpecial('Chicken Biryani');
        }
      } catch (err) {
        console.error("Error fetching dashboard data", err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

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
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-700 mb-2">Error Loading Dashboard</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!studentData) {
    return <div className="text-center text-gray-500">No data available</div>;
  }

  return (
    <div className="space-y-6">
      {/* Profile and Today's Special */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="card lg:col-span-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full -mr-20 -mt-20" />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {studentData.name[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{studentData.name}</h2>
                  <p className="text-gray-600 mt-1">
                    {studentData.year} Year • {studentData.branch} • Class {studentData.class_section}
                  </p>
                </div>
              </div>
              <span className={`badge ${studentData.fee_status === 'Paid' ? 'badge-success' : 'badge-danger'} text-sm px-4 py-2`}>
                {studentData.fee_status === 'Paid' ? '✓ ' : '✗ '}Fee {studentData.fee_status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <Home size={16} />
                  <p className="text-xs font-semibold uppercase">Room Number</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">{studentData.room_number || 'Not Assigned'}</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600 mb-1">
                  <User size={16} />
                  <p className="text-xs font-semibold uppercase">Roommates</p>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">
                  {roommates.length > 0 
                    ? roommates.map(r => r.name.split(' ')[0]).join(', ') 
                    : 'None'}
                </p>
                {roommates.length > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    {roommates.length} {roommates.length === 1 ? 'roommate' : 'roommates'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Today's Special Card */}
        <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white flex flex-col justify-center items-center text-center p-8">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
            <Utensils size={32} className="text-white" />
          </div>
          <h3 className="text-lg font-semibold opacity-90 mb-2">Today's Special</h3>
          <p className="text-3xl font-bold mb-2">{todaysSpecial}</p>
          <p className="text-sm opacity-80">Don't miss dinner tonight!</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => navigate('/student/complaints')} 
            className="card hover:border-red-200 hover:bg-red-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <AlertCircle size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Submit Complaint</h4>
            <p className="text-sm text-gray-600">Report an issue or complaint</p>
          </button>

          <button 
            onClick={() => navigate('/student/maintenance')} 
            className="card hover:border-blue-200 hover:bg-blue-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <Wrench size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Request Maintenance</h4>
            <p className="text-sm text-gray-600">Submit a maintenance request</p>
          </button>

          <button 
            onClick={() => navigate('/student/room-change')} 
            className="card hover:border-green-200 hover:bg-green-50 text-left group transition-all"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
              <DoorOpen size={24} />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Request Room Change</h4>
            <p className="text-sm text-gray-600">Apply for room transfer</p>
          </button>
        </div>
      </div>

      {/* Roommates Detail (if exists) */}
      {roommates.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Your Roommates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roommates.map((roommate) => (
              <div key={roommate.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {roommate.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{roommate.name}</p>
                  <p className="text-xs text-gray-600">{roommate.year} • {roommate.branch}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;