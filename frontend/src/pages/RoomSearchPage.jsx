import React, { useState } from 'react';
import { Search, User, BookOpen, MapPin, CreditCard, Hash, Users, Phone, Mail } from 'lucide-react';

const RoomSearchPage = () => {
  const [roomNumber, setRoomNumber] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!roomNumber.trim()) return;

    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`http://localhost:5000/api/admin/rooms/${roomNumber}`);
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
        setSearched(true);
      } else {
        throw new Error('Failed to fetch room data');
      }
    } catch (err) {
      console.error("Error searching room", err);
      setError('Failed to search room');
      setStudents([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const getFeeStatusColor = (status) => {
    return status === 'Paid' ? 'badge-success' : 'badge-danger';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Room Search</h2>
        <p className="text-gray-600 mt-1">Search for students by room number</p>
      </div>

      {/* Search Form */}
      <div className="card">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                className="input pl-10"
                placeholder="Enter room number (e.g., 101)"
                required
              />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {/* Results */}
      {searched && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              {students.length > 0 
                ? `Room ${roomNumber} - ${students.length} Student${students.length !== 1 ? 's' : ''}` 
                : `Room ${roomNumber} - No Students`}
            </h3>
            {students.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users size={18} />
                <span>Occupancy: {students.length}/3</span>
              </div>
            )}
          </div>
          
          {error ? (
            <div className="text-center py-8">
              <div className="text-red-500 mb-2">Error: {error}</div>
              <button onClick={handleSearch} className="btn btn-primary">
                Retry
              </button>
            </div>
          ) : students.length > 0 ? (
            <div className="space-y-4">
              {students.map((student, index) => (
                <div key={student.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl flex-shrink-0 shadow-lg">
                      {student.name[0]}
                    </div>
                    
                    {/* Student Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">{student.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">Student #{index + 1} in Room {roomNumber}</p>
                        </div>
                        <span className={`badge ${getFeeStatusColor(student.fee_status)} text-sm px-4 py-2`}>
                          {student.fee_status === 'Paid' ? '✓ ' : '✗ '}Fee {student.fee_status}
                        </span>
                      </div>
                      
                      {/* Detailed Info Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <Hash size={16} />
                            <span className="text-xs font-semibold uppercase">Student ID</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">{student.id}</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <BookOpen size={16} />
                            <span className="text-xs font-semibold uppercase">Academic Year</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">{student.year} Year</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <MapPin size={16} />
                            <span className="text-xs font-semibold uppercase">Branch</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">{student.branch}</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <User size={16} />
                            <span className="text-xs font-semibold uppercase">Class Section</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">Section {student.class_section}</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <MapPin size={16} />
                            <span className="text-xs font-semibold uppercase">Room Number</span>
                          </div>
                          <p className="text-sm font-bold text-gray-900">Room {student.room_number}</p>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <CreditCard size={16} />
                            <span className="text-xs font-semibold uppercase">Fee Status</span>
                          </div>
                          <p className={`text-sm font-bold ${student.fee_status === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
                            {student.fee_status}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No students are currently assigned to this room</p>
              <p className="text-gray-400 text-sm mt-2">This room is available for allocation</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RoomSearchPage;