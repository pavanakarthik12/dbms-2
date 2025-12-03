import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Utensils, Edit, Save, X } from 'lucide-react';

const MenuPage = () => {
  const { user } = useAuth();
  const [menu, setMenu] = useState({});
  const [editingDay, setEditingDay] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      
      const response = await fetch('http://localhost:5000/api/menu');
      if (response.ok) {
        const data = await response.json();
        setMenu(data);
      } else {
        throw new Error('Failed to fetch menu');
      }
    } catch (err) {
      console.error("Error fetching menu", err);
      setError('Failed to load menu');
      // Fallback to placeholder data
      setMenu({
        Monday: {
          breakfast: 'Aloo Paratha, Curd, Tea',
          lunch: 'Rice, Dal, Paneer Butter Masala, Roti, Salad',
          snacks: 'Biscuits, Tea',
          dinner: 'Chapati, Mix Veg, Rice, Dal, Dessert'
        },
        Tuesday: {
          breakfast: 'Poha, Jalebi, Tea',
          lunch: 'Rice, Dal, Chicken Curry, Roti, Salad',
          snacks: 'Sandwich, Tea',
          dinner: 'Chapati, Palak Paneer, Rice, Dal, Dessert'
        },
        Wednesday: {
          breakfast: 'Idli, Sambhar, Chutney, Tea',
          lunch: 'Rice, Dal, Egg Curry, Roti, Salad',
          snacks: 'Vada Pav, Tea',
          dinner: 'Chapati, Rajma, Rice, Dal, Dessert'
        },
        Thursday: {
          breakfast: 'Upma, Coconut Chutney, Tea',
          lunch: 'Rice, Dal, Fish Curry, Roti, Salad',
          snacks: 'Samosa, Tea',
          dinner: 'Chapati, Kadhi, Rice, Dal, Dessert'
        },
        Friday: {
          breakfast: 'Dosa, Sambhar, Chutney, Tea',
          lunch: 'Rice, Dal, Mutton Curry, Roti, Salad',
          snacks: 'Puff, Tea',
          dinner: 'Chapati, Malai Kofta, Rice, Dal, Dessert'
        },
        Saturday: {
          breakfast: 'Poori, Bhaji, Tea',
          lunch: 'Rice, Dal, Chicken Biryani, Raita',
          snacks: 'Momos, Tea',
          dinner: 'Chapati, Dal Fry, Rice, Dessert'
        },
        Sunday: {
          breakfast: 'Chole Bhature, Tea',
          lunch: 'Rice, Dal, Paneer Tikka Masala, Roti, Salad',
          snacks: 'Pakoda, Tea',
          dinner: 'Chapati, Shahi Paneer, Rice, Dal, Dessert'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (day) => {
    setEditingDay(day);
    setEditForm({ ...menu[day] });
  };

  const cancelEdit = () => {
    setEditingDay(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    if (!editingDay) return;
    
    try {
      const response = await fetch('http://localhost:5000/api/admin/menu/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          day: editingDay,
          ...editForm
        }),
      });

      if (response.ok) {
        setMenu({ ...menu, [editingDay]: editForm });
        setEditingDay(null);
        setEditForm({});
      } else {
        throw new Error('Failed to update menu');
      }
    } catch (err) {
      console.error("Error updating menu", err);
      setError('Failed to update menu');
    }
  };

  const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-red-50 border-red-200">
        <div className="text-center py-8">
          <Utensils className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-700 mb-2">Error Loading Menu</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchMenu} 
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
          <h2 className="text-2xl font-bold text-gray-900">Weekly Mess Menu</h2>
          <p className="text-gray-600 mt-1">Plan your meals throughout the week</p>
        </div>
        {isAdmin && (
          <div className="text-sm text-gray-500">
            Click on any meal to edit
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {daysOrder.map((day) => (
          <div key={day} className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">{day}</h3>
              {isAdmin && editingDay !== day && (
                <button 
                  onClick={() => startEdit(day)}
                  className="btn btn-secondary text-sm"
                >
                  <Edit size={16} />
                  Edit
                </button>
              )}
            </div>

            {editingDay === day ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Breakfast</label>
                  <input
                    type="text"
                    value={editForm.breakfast || ''}
                    onChange={(e) => setEditForm({ ...editForm, breakfast: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lunch</label>
                  <input
                    type="text"
                    value={editForm.lunch || ''}
                    onChange={(e) => setEditForm({ ...editForm, lunch: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Snacks</label>
                  <input
                    type="text"
                    value={editForm.snacks || ''}
                    onChange={(e) => setEditForm({ ...editForm, snacks: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dinner</label>
                  <input
                    type="text"
                    value={editForm.dinner || ''}
                    onChange={(e) => setEditForm({ ...editForm, dinner: e.target.value })}
                    className="input"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={saveEdit} className="btn btn-primary flex-1">
                    <Save size={16} />
                    Save
                  </button>
                  <button onClick={cancelEdit} className="btn btn-secondary">
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="meal-item">
                  <div className="meal-label">Breakfast</div>
                  <div className="meal-content">{menu[day]?.breakfast || '-'}</div>
                </div>
                <div className="meal-item">
                  <div className="meal-label">Lunch</div>
                  <div className="meal-content">{menu[day]?.lunch || '-'}</div>
                </div>
                <div className="meal-item">
                  <div className="meal-label">Snacks</div>
                  <div className="meal-content">{menu[day]?.snacks || '-'}</div>
                </div>
                <div className="meal-item">
                  <div className="meal-label">Dinner</div>
                  <div className="meal-content">{menu[day]?.dinner || '-'}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;