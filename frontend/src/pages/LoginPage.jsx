import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, User, Lock, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dbReady, setDbReady] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Give a moment for DB to initialize
    const timer = setTimeout(() => setDbReady(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(username, password);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (err) {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (user, pass) => {
    setUsername(user);
    setPassword(pass);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {!dbReady ? (
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing database...</p>
        </div>
      ) : (
        <div className="max-w-md w-full">
        <div className="text-center mb-6 sm:mb-8 animate-fade-in">
          <img 
            src="/vjit-logo.png" 
            alt="VJIT Logo" 
            className="w-32 h-32 sm:w-40 sm:h-40 object-contain mx-auto mb-4"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          <div className="w-24 h-24 sm:w-36 sm:h-36 bg-gradient-to-br from-red-600 to-blue-900 rounded-2xl flex items-center justify-center text-white font-bold text-4xl sm:text-6xl shadow-2xl mx-auto mb-4" style={{display: 'none'}}>
            VJ
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Vidya Jyothi Hostel</h1>
          <p className="text-sm sm:text-base text-gray-600">Hostel Management System</p>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Vidya Jyothi Institute of Technology</p>
        </div>

        <div className="card animate-fade-in">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">Login</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="input pl-11"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-11"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3 text-lg"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={20} />
                  Login
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center font-medium">Quick Login</p>
            <div className="space-y-2">
              <button
                onClick={() => quickLogin('admin', 'admin123')}
                className="w-full btn btn-secondary text-sm py-2"
              >
                Login as Admin
              </button>
              <button
                onClick={() => quickLogin('student1', 'student123')}
                className="w-full btn btn-secondary text-sm py-2"
              >
                Login as Student
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 sm:mt-6">
          <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-2">
            Developed by IT Branch
          </p>
          <div className="text-xs text-gray-600 space-y-1">
            <p>Aryan Chouti (24911A12D4)</p>
            <p>Sai Srujan (24911A12H2)</p>
            <p>Pavanakarthikeya.CH (24911A12H6)</p>
            <p>Faizan Ali (24911A12H0)</p>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            © {new Date().getFullYear()} Vidya Jyothi Institute of Technology. All rights reserved.
          </p>
        </div>
      </div>
      )}
    </div>
  );
};

export default LoginPage;