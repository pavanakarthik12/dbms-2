import React, { useState, useEffect } from 'react';
import { FileText, Download, Filter, Users, IndianRupee, Home } from 'lucide-react';

const StudentReportsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('all');
  const [filters, setFilters] = useState({
    year: '',
    branch: '',
    feeStatus: '',
    room: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/all-students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredStudents = () => {
    return students.filter(student => {
      if (filters.year && student.year !== filters.year) return false;
      if (filters.branch && student.branch !== filters.branch) return false;
      if (filters.feeStatus && student.fee_status !== filters.feeStatus) return false;
      if (filters.room && student.room_number !== filters.room) return false;
      return true;
    });
  };

  const generateReport = () => {
    const filteredStudents = getFilteredStudents();
    
    switch(reportType) {
      case 'all':
        return filteredStudents;
      case 'fee':
        return filteredStudents.map(s => ({
          name: s.name,
          id: s.id,
          room: s.room_number,
          fee_status: s.fee_status,
          amount: s.fee_status === 'Paid' ? '₹5000' : '₹0'
        }));
      case 'room':
        return filteredStudents.map(s => ({
          name: s.name,
          id: s.id,
          room: s.room_number,
          year: s.year,
          branch: s.branch
        }));
      default:
        return filteredStudents;
    }
  };

  const exportToCSV = () => {
    const data = generateReport();
    if (data.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student_report_${reportType}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getReportStats = () => {
    const filteredStudents = getFilteredStudents();
    const totalStudents = filteredStudents.length;
    const paidStudents = filteredStudents.filter(s => s.fee_status === 'Paid').length;
    const totalCollection = paidStudents * 5000;
    const uniqueRooms = new Set(filteredStudents.map(s => s.room_number)).size;

    return { totalStudents, paidStudents, totalCollection, uniqueRooms };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading reports...</div>
      </div>
    );
  }

  const stats = getReportStats();
  const reportData = generateReport();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Student Reports</h1>
        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalStudents}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Fee Paid</p>
              <p className="text-2xl font-bold text-green-600">{stats.paidStudents}</p>
            </div>
            <IndianRupee className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Collection</p>
              <p className="text-2xl font-bold text-gray-800">₹{stats.totalCollection.toLocaleString()}</p>
            </div>
            <IndianRupee className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Occupied Rooms</p>
              <p className="text-2xl font-bold text-gray-800">{stats.uniqueRooms}</p>
            </div>
            <Home className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-800">Filters & Report Type</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Complete Report</option>
              <option value="fee">Fee Report</option>
              <option value="room">Room Report</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
            <select
              value={filters.year}
              onChange={(e) => setFilters({...filters, year: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Years</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Branch</label>
            <select
              value={filters.branch}
              onChange={(e) => setFilters({...filters, branch: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Branches</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fee Status</label>
            <select
              value={filters.feeStatus}
              onChange={(e) => setFilters({...filters, feeStatus: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Not Paid">Not Paid</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Room</label>
            <input
              type="text"
              placeholder="e.g., 101"
              value={filters.room}
              onChange={(e) => setFilters({...filters, room: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <button
          onClick={() => setFilters({ year: '', branch: '', feeStatus: '', room: '' })}
          className="mt-4 text-sm text-blue-600 hover:text-blue-700"
        >
          Clear All Filters
        </button>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            {reportType === 'all' && 'Complete Student Report'}
            {reportType === 'fee' && 'Fee Collection Report'}
            {reportType === 'room' && 'Room-wise Student Report'}
            <span className="text-sm font-normal text-gray-500">({reportData.length} records)</span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {reportData.length > 0 && Object.keys(reportData[0]).map((key) => (
                  <th
                    key={key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {key.replace('_', ' ')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reportData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  {Object.values(row).map((value, i) => (
                    <td key={i} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          
          {reportData.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No data available for the selected filters
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentReportsPage;
