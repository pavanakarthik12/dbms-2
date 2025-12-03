import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, CheckCircle, X, MessageSquare } from 'lucide-react';

const ComplaintsPage = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchComplaints();
  }, [user]);

  const fetchComplaints = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      
      let url;
      if (isAdmin) {
        url = 'http://localhost:5000/api/complaints/all';
      } else {
        // Use the student-specific endpoint
        url = `http://localhost:5000/api/student/complaints/${user.id}`;
      }
      
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setComplaints(data);
      } else {
        throw new Error('Failed to fetch complaints');
      }
    } catch (err) {
      console.error("Error fetching complaints", err);
      setError('Failed to load complaints');
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      const response = await fetch('http://localhost:5000/api/complaints/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_id: user.id,
          title: newComplaint.title,
          description: newComplaint.description
        }),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setNewComplaint({ title: '', description: '' });
        fetchComplaints();
      } else {
        throw new Error('Failed to submit complaint');
      }
    } catch (err) {
      console.error("Error submitting complaint", err);
      setError('Failed to submit complaint');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/complaints/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchComplaints();
      } else {
        throw new Error('Failed to update complaint status');
      }
    } catch (err) {
      console.error("Error updating status", err);
      setError('Failed to update complaint status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return 'badge-success';
      case 'In-Progress': return 'badge-info';
      default: return 'badge-warning';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading complaints...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <div className="text-center py-8">
          <MessageSquare className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-700 mb-2">Error Loading Complaints</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchComplaints} 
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
          <h2 className="text-2xl font-bold text-gray-900">Complaints</h2>
          <p className="text-gray-600 mt-1">View and manage complaints</p>
        </div>
        {!isAdmin && (
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
            <Plus size={18} />
            New Complaint
          </button>
        )}
      </div>

      {complaints.length === 0 ? (
        <div className="card text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No complaints found</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {complaints.map((complaint) => (
            <div key={complaint.id} className="card">
              <div className="flex flex-col md:flex-row gap-4 justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <MessageSquare size={18} className="text-gray-400" />
                    <h3 className="font-bold text-gray-900">{complaint.title}</h3>
                    <span className={`badge ${getStatusColor(complaint.status)}`}>
                      {complaint.status}
                    </span>
                    <span className="text-xs text-gray-400">{complaint.date}</span>
                  </div>
                  <p className="text-gray-600 mb-3">{complaint.description}</p>
                  {isAdmin && (
                    <p className="text-sm text-primary-600 font-medium">
                      By: {complaint.student_name || complaint.name} (Room {complaint.room_number})
                    </p>
                  )}
                </div>

                {isAdmin && complaint.status !== 'Resolved' && (
                  <div className="flex gap-2 md:flex-col">
                    {complaint.status === 'Pending' && (
                      <button
                        onClick={() => updateStatus(complaint.id, 'In-Progress')}
                        className="btn bg-blue-100 text-blue-700 hover:bg-blue-200 text-sm px-3 py-2"
                      >
                        Start Work
                      </button>
                    )}
                    <button
                      onClick={() => updateStatus(complaint.id, 'Resolved')}
                      className="btn btn-success text-sm px-3 py-2"
                    >
                      <CheckCircle size={16} />
                      Resolve
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Complaint Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Submit Complaint</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                  className="input"
                  placeholder="Brief title for your complaint"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                  className="input min-h-[120px]"
                  placeholder="Describe your complaint in detail"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn btn-primary flex-1">
                  Submit Complaint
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

export default ComplaintsPage;