import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, CheckCircle, X, Wrench } from 'lucide-react';

const MaintenancePage = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({ type: 'Electrical', description: '', urgency: 'Medium' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchRequests();
  }, [user]);

  const fetchRequests = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      let url;
      if (isAdmin) {
        url = 'http://localhost:5000/api/maintenance/all';
      } else {
        // Use the student-specific endpoint
        url = `http://localhost:5000/api/student/maintenance/${user.id}`;
      }
      
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setRequests(data);
      } else {
        throw new Error('Failed to fetch maintenance requests');
      }
    } catch (err) {
      console.error("Error fetching maintenance requests", err);
      setError('Failed to load maintenance requests');
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      const response = await fetch('http://localhost:5000/api/maintenance/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_id: user.id,
          type: newRequest.type,
          description: newRequest.description,
          urgency: newRequest.urgency
        }),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setNewRequest({ type: 'Electrical', description: '', urgency: 'Medium' });
        fetchRequests();
      } else {
        throw new Error('Failed to submit maintenance request');
      }
    } catch (err) {
      console.error("Error submitting request", err);
      setError('Failed to submit maintenance request');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/maintenance/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchRequests();
      } else {
        throw new Error('Failed to update maintenance status');
      }
    } catch (err) {
      console.error("Error updating status", err);
      setError('Failed to update maintenance status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'badge-success';
      case 'In-Progress': return 'badge-info';
      default: return 'badge-warning';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading maintenance requests...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <div className="text-center py-8">
          <Wrench className="w-12 h-12 text-red-500 mx-auto mb-4" />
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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Maintenance Requests</h2>
          <p className="text-gray-600 mt-1">Track and manage maintenance issues</p>
        </div>
        {!isAdmin && (
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
            <Plus size={18} />
            New Request
          </button>
        )}
      </div>

      {requests.length === 0 ? (
        <div className="card text-center py-12">
          <Wrench className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No maintenance requests found</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {requests.map((req) => (
            <div key={req.id} className="card">
              <div className="flex flex-col md:flex-row gap-4 justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <Wrench size={18} className="text-gray-400" />
                    <h3 className="font-bold text-gray-900">{req.type}</h3>
                    <span className={`badge ${getStatusColor(req.status)}`}>
                      {req.status}
                    </span>
                    <span className={`badge border ${getUrgencyColor(req.urgency)}`}>
                      {req.urgency} Priority
                    </span>
                    <span className="text-xs text-gray-400">{req.date}</span>
                  </div>
                  <p className="text-gray-600 mb-3">{req.description}</p>
                  {isAdmin && (
                    <p className="text-sm text-primary-600 font-medium">
                      By: {req.student_name || req.name} (Room {req.room_number})
                    </p>
                  )}
                </div>

                {isAdmin && req.status !== 'Completed' && (
                  <div className="flex gap-2 md:flex-col">
                    {req.status === 'Pending' && (
                      <button
                        onClick={() => updateStatus(req.id, 'In-Progress')}
                        className="btn bg-blue-100 text-blue-700 hover:bg-blue-200 text-sm px-3 py-2"
                      >
                        Start Work
                      </button>
                    )}
                    <button
                      onClick={() => updateStatus(req.id, 'Completed')}
                      className="btn btn-success text-sm px-3 py-2"
                    >
                      <CheckCircle size={16} />
                      Complete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Request Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Request Maintenance</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={newRequest.type}
                  onChange={(e) => setNewRequest({ ...newRequest, type: e.target.value })}
                  className="input"
                >
                  <option>Electrical</option>
                  <option>Plumbing</option>
                  <option>Furniture</option>
                  <option>AC/Heating</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                <select
                  value={newRequest.urgency}
                  onChange={(e) => setNewRequest({ ...newRequest, urgency: e.target.value })}
                  className="input"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newRequest.description}
                  onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                  className="input min-h-[120px]"
                  placeholder="Describe the maintenance issue in detail"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn btn-primary flex-1">
                  Submit Request
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaintenancePage;