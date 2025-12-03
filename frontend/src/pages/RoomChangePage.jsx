import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Home, ArrowRight, User, Calendar, Clock } from 'lucide-react';

const RoomChangePage = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [newRequest, setNewRequest] = useState({
    currentRoom: '',
    requestedRoom: '',
    reason: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      // For now, we'll use placeholder data since the backend endpoint is not fully implemented
      const placeholderRequests = [
        {
          id: 1,
          currentRoom: '101',
          requestedRoom: '205',
          reason: 'Looking for a quieter room',
          status: 'Pending',
          date: '2023-06-15',
          reviewedBy: null
        },
        {
          id: 2,
          currentRoom: '101',
          requestedRoom: '110',
          reason: 'Want to be closer to friends',
          status: 'Approved',
          date: '2023-05-20',
          reviewedBy: 'Admin'
        }
      ];
      
      setRequests(placeholderRequests);
    } catch (err) {
      console.error("Error fetching room change requests", err);
      setError('Failed to load room change requests');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      // For now, we'll just add to local state since the backend endpoint is not fully implemented
      const newReq = {
        id: requests.length + 1,
        currentRoom: newRequest.currentRoom,
        requestedRoom: newRequest.requestedRoom,
        reason: newRequest.reason,
        status: 'Pending',
        date: new Date().toISOString().split('T')[0],
        reviewedBy: null
      };
      
      setRequests([newReq, ...requests]);
      setNewRequest({ currentRoom: '', requestedRoom: '', reason: '' });
    } catch (err) {
      console.error("Error submitting request", err);
      setError('Failed to submit room change request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'badge-success';
      case 'Rejected': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading room change requests...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <div className="text-center py-8">
          <Home className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-700 mb-2">Error Loading Requests</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchRequests} 
            className="btn btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Room Change Request</h2>
        <p className="text-gray-600 mt-1">Request to change your assigned room</p>
      </div>

      {/* Request Form */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Submit New Request</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Room</label>
              <input
                type="text"
                value={newRequest.currentRoom}
                onChange={(e) => setNewRequest({ ...newRequest, currentRoom: e.target.value })}
                className="input"
                placeholder="Enter your current room number"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requested Room</label>
              <input
                type="text"
                value={newRequest.requestedRoom}
                onChange={(e) => setNewRequest({ ...newRequest, requestedRoom: e.target.value })}
                className="input"
                placeholder="Enter desired room number"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Change</label>
            <textarea
              value={newRequest.reason}
              onChange={(e) => setNewRequest({ ...newRequest, reason: e.target.value })}
              className="input min-h-[100px]"
              placeholder="Explain why you want to change rooms"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>

      {/* Previous Requests */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Previous Requests</h3>
        
        {requests.length === 0 ? (
          <div className="text-center py-8">
            <Home className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No room change requests found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{request.currentRoom}</span>
                        <ArrowRight size={16} className="text-gray-400" />
                        <span className="font-medium">{request.requestedRoom}</span>
                      </div>
                      <span className={`badge ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{request.reason}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {request.date}
                      </div>
                      {request.reviewedBy && (
                        <div className="flex items-center gap-1">
                          <User size={14} />
                          {request.reviewedBy}
                        </div>
                      )}
                    </div>
                  </div>
                  {request.status === 'Pending' && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={16} />
                      Pending Review
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomChangePage;