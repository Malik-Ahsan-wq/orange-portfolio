import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const DashboardStats = () => {
  const [stats, setStats] = useState({
    totalContacts: 0,
    newContacts: 0,
    readContacts: 0,
    repliedContacts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await api.get('/contact/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading stats...</div>;
  }

  const statCards = [
    { title: 'Total Contacts', value: stats.totalContacts, color: 'bg-blue-500', icon: '📧' },
    { title: 'New Messages', value: stats.newContacts, color: 'bg-green-500', icon: '🆕' },
    { title: 'Read Messages', value: stats.readContacts, color: 'bg-yellow-500', icon: '👁️' },
    { title: 'Replied Messages', value: stats.repliedContacts, color: 'bg-purple-500', icon: '✅' }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-l-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className={`p-3 rounded-full ${card.color} text-white text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <div className="text-2xl mb-2">📊</div>
            <div className="font-medium">View Analytics</div>
          </button>
          <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <div className="text-2xl mb-2">📝</div>
            <div className="font-medium">Add New Project</div>
          </button>
          <button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <div className="text-2xl mb-2">⚙️</div>
            <div className="font-medium">Settings</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;