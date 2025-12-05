import React, { useEffect, useState } from 'react';
import { IndianRupee, Search, Filter, Download, Calendar, Users, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const FeeTrackingPage = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, paid, unpaid
  const [branchFilter, setBranchFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name'); // name, pending_days, room

  // Fee configuration
  const MONTHLY_FEE = 5000;
  const FEE_DUE_DATE = 5; // 5th of each month

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [students, searchQuery, statusFilter, branchFilter, yearFilter, sortBy]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/admin/stats');
      
      if (response.ok) {
        const statsData = await response.json();
        
        // Fetch all students for fee tracking
        const studentsResponse = await fetch('http://localhost:5000/api/admin/all-students');
        if (studentsResponse.ok) {
          const studentsData = await studentsResponse.json();
          const enrichedStudents = studentsData.map(student => ({
            ...student,
            pending_days: student.fee_status === 'Not Paid' ? calculatePendingDays() : 0,
            last_payment_date: student.fee_status === 'Paid' ? getCurrentMonthStart() : null
          }));
          setStudents(enrichedStudents);
        } else {
          // Fallback: create sample data if endpoint doesn't exist
          setStudents([]);
        }
      }
    } catch (err) {
      console.error("Error fetching students", err);
      setError('Failed to load fee tracking data');
    } finally {
      setLoading(false);
    }
  };

  const calculatePendingDays = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const dueDate = new Date(currentYear, currentMonth, FEE_DUE_DATE);
    
    if (today > dueDate) {
      const diffTime = Math.abs(today - dueDate);
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const getCurrentMonthStart = () => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  };

  const applyFilters = () => {
    let filtered = [...students];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(student => 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.room_number?.toString().includes(searchQuery) ||
        student.id.toString().includes(searchQuery)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(student => 
        statusFilter === 'paid' ? student.fee_status === 'Paid' : student.fee_status === 'Not Paid'
      );
    }

    // Branch filter
    if (branchFilter !== 'all') {
      filtered = filtered.filter(student => student.branch === branchFilter);
    }

    // Year filter
    if (yearFilter !== 'all') {
      filtered = filtered.filter(student => student.year === yearFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'pending_days':
          return b.pending_days - a.pending_days;
        case 'room':
          return (a.room_number || '').localeCompare(b.room_number || '');
        default:
          return 0;
      }
    });

    setFilteredStudents(filtered);
  };

  const calculateStats = () => {
    const totalStudents = students.length;
    const paidStudents = students.filter(s => s.fee_status === 'Paid').length;
    const unpaidStudents = totalStudents - paidStudents;
    const monthlyCollection = paidStudents * MONTHLY_FEE;
    const pendingCollection = unpaidStudents * MONTHLY_FEE;
    const collectionRate = totalStudents > 0 ? (paidStudents / totalStudents) * 100 : 0;

    return {
      totalStudents,
      paidStudents,
      unpaidStudents,
      monthlyCollection,
      pendingCollection,
      collectionRate
    };
  };

  const getUniqueBranches = () => {
    return [...new Set(students.map(s => s.branch))].sort();
  };

  const getUniqueYears = () => {
    return [...new Set(students.map(s => s.year))].sort();
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Room', 'Year', 'Branch', 'Class', 'Fee Status', 'Pending Days', 'Amount Due'];
    const rows = filteredStudents.map(s => [
      s.id,
      s.name,
      s.room_number || 'N/A',
      s.year,
      s.branch,
      s.class_section,
      s.fee_status,
      s.pending_days,
      s.fee_status === 'Paid' ? 0 : MONTHLY_FEE
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fee-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const stats = calculateStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading fee tracking data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fee Tracking & Management</h2>
          <p className="text-gray-600 mt-1">Monitor payments, collections, and pending dues</p>
        </div>
        <button onClick={exportToCSV} className="btn btn-primary">
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">Monthly Collection</p>
              <p className="text-3xl font-bold text-green-900 mt-2">₹{stats.monthlyCollection.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-1">{stats.paidStudents} students paid</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <IndianRupee className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700">Pending Collection</p>
              <p className="text-3xl font-bold text-red-900 mt-2">₹{stats.pendingCollection.toLocaleString()}</p>
              <p className="text-xs text-red-600 mt-1">{stats.unpaidStudents} students pending</p>
            </div>
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertCircle className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">Collection Rate</p>
              <p className="text-3xl font-bold text-blue-900 mt-2">{stats.collectionRate.toFixed(1)}%</p>
              <p className="text-xs text-blue-600 mt-1">of total students</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={24} />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">Total Students</p>
              <p className="text-3xl font-bold text-purple-900 mt-2">{stats.totalStudents}</p>
              <p className="text-xs text-purple-600 mt-1">in hostel</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="text-white" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10"
                placeholder="Name, ID, or Room..."
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Not Paid</option>
            </select>
          </div>

          {/* Branch Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Branches</option>
              {getUniqueBranches().map(branch => (
                <option key={branch} value={branch}>{branch}</option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Years</option>
              {getUniqueYears().map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input"
            >
              <option value="name">Name</option>
              <option value="pending_days">Pending Days</option>
              <option value="room">Room Number</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <p>Showing {filteredStudents.length} of {students.length} students</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setBranchFilter('all');
              setYearFilter('all');
              setSortBy('name');
            }}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Year/Branch</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Fee Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Pending Days</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {student.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-500">ID: {student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900 font-medium">{student.room_number || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-900">{student.year}</p>
                        <p className="text-sm text-gray-500">{student.branch} - {student.class_section}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {student.fee_status === 'Paid' ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700 border border-green-200">
                          <CheckCircle size={14} />
                          Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700 border border-red-200">
                          <AlertCircle size={14} />
                          Not Paid
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {student.pending_days > 0 ? (
                        <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
                          <Clock size={16} />
                          {student.pending_days} days
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${student.fee_status === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
                        ₹{student.fee_status === 'Paid' ? '0' : MONTHLY_FEE.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p>No students found matching your filters</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FeeTrackingPage;
