import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const tabs = [
    { id: 'stats', label: 'Dashboard', icon: '📊' },
    { id: 'contacts', label: 'Contacts', icon: '📧' },
    { id: 'projects', label: 'Projects', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '🛠️' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm">AM</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                  <p className="text-xs text-gray-500">Portfolio Management System</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Welcome back, Admin</span>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm font-medium">A</span>
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 text-sm bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-lg transition-colors duration-200"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-64">
            <nav className="bg-white rounded-xl shadow-sm border p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Navigation</h3>
                <p className="text-sm text-gray-500">Manage your portfolio content</p>
              </div>
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:transform hover:scale-105'
                      }`}
                    >
                      <span className="mr-3 text-lg">{tab.icon}</span>
                      <span className="font-medium">{tab.label}</span>
                      {activeTab === tab.id && (
                        <span className="ml-auto">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Quick Stats</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Views</span>
                    <span className="font-medium text-gray-900">1,234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">This Month</span>
                    <span className="font-medium text-green-600">+12%</span>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-lg shadow p-6">
              {activeTab === 'stats' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100 text-sm font-medium">Total Contacts</p>
                          <p className="text-3xl font-bold">24</p>
                        </div>
                        <div className="bg-blue-400 bg-opacity-30 rounded-full p-3">
                          <span className="text-2xl">📧</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100 text-sm font-medium">New Messages</p>
                          <p className="text-3xl font-bold">8</p>
                        </div>
                        <div className="bg-green-400 bg-opacity-30 rounded-full p-3">
                          <span className="text-2xl">🆕</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100 text-sm font-medium">Projects</p>
                          <p className="text-3xl font-bold">12</p>
                        </div>
                        <div className="bg-purple-400 bg-opacity-30 rounded-full p-3">
                          <span className="text-2xl">💼</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100 text-sm font-medium">Skills</p>
                          <p className="text-3xl font-bold">18</p>
                        </div>
                        <div className="bg-orange-400 bg-opacity-30 rounded-full p-3">
                          <span className="text-2xl">🛠️</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <button 
                        onClick={() => setActiveTab('contacts')}
                        className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
                      >
                        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">📊</div>
                        <div className="font-medium text-gray-900">Manage Contacts</div>
                        <div className="text-sm text-gray-500">View and respond to messages</div>
                      </button>
                      <button 
                        onClick={() => setActiveTab('projects')}
                        className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
                      >
                        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">📝</div>
                        <div className="font-medium text-gray-900">Add New Project</div>
                        <div className="text-sm text-gray-500">Showcase your latest work</div>
                      </button>
                      <button 
                        onClick={() => setActiveTab('skills')}
                        className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
                      >
                        <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">⚙️</div>
                        <div className="font-medium text-gray-900">Update Skills</div>
                        <div className="text-sm text-gray-500">Manage your expertise</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'contacts' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Contact Messages</h2>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">Total: 24 messages</span>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Export CSV
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
                                  <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                                    JD
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">John Doe</div>
                                  <div className="text-sm text-gray-500">john@example.com</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                New
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              2 hours ago
                            </td>
                            <td className="px-6 py-4 text-sm font-medium space-x-2">
                              <button className="text-blue-600 hover:text-blue-900 transition-colors">View</button>
                              <button className="text-green-600 hover:text-green-900 transition-colors">Reply</button>
                              <button className="text-red-600 hover:text-red-900 transition-colors">Delete</button>
                            </td>
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
                                  <div className="h-10 w-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium">
                                    SM
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">Sarah Miller</div>
                                  <div className="text-sm text-gray-500">sarah@company.com</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                Replied
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              1 day ago
                            </td>
                            <td className="px-6 py-4 text-sm font-medium space-x-2">
                              <button className="text-blue-600 hover:text-blue-900 transition-colors">View</button>
                              <button className="text-green-600 hover:text-green-900 transition-colors">Reply</button>
                              <button className="text-red-600 hover:text-red-900 transition-colors">Delete</button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'projects' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Projects Management</h2>
                    <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl">
                      <span className="mr-2">➕</span>
                      Add New Project
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-shadow duration-200">
                      <div className="aspect-video bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-xl flex items-center justify-center">
                        <span className="text-white text-4xl">🌐</span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg text-gray-900">E-Commerce Website</h3>
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                            Featured
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          A modern e-commerce platform built with React and Node.js featuring payment integration and admin dashboard.
                        </p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">React</span>
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Node.js</span>
                          <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">MongoDB</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-3">
                            <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">🔗 Live</a>
                            <a href="#" className="text-gray-600 hover:text-gray-800 text-sm font-medium">💻 GitHub</a>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm">✏️ Edit</button>
                            <button className="text-red-600 hover:text-red-800 text-sm">🗑️ Delete</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-shadow duration-200">
                      <div className="aspect-video bg-gradient-to-br from-green-400 to-blue-500 rounded-t-xl flex items-center justify-center">
                        <span className="text-white text-4xl">📱</span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg text-gray-900">Mobile App UI</h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          Beautiful mobile app interface design with smooth animations and modern UI components.
                        </p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          <span className="bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded">React Native</span>
                          <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">Figma</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-3">
                            <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">🔗 Demo</a>
                            <a href="#" className="text-gray-600 hover:text-gray-800 text-sm font-medium">💻 Code</a>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm">✏️ Edit</button>
                            <button className="text-red-600 hover:text-red-800 text-sm">🗑️ Delete</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-shadow duration-200">
                      <div className="aspect-video bg-gradient-to-br from-purple-400 to-pink-500 rounded-t-xl flex items-center justify-center">
                        <span className="text-white text-4xl">📊</span>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg text-gray-900">Analytics Dashboard</h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          Real-time analytics dashboard with interactive charts and data visualization components.
                        </p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">Vue.js</span>
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Chart.js</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-3">
                            <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">🔗 Live</a>
                            <a href="#" className="text-gray-600 hover:text-gray-800 text-sm font-medium">💻 GitHub</a>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm">✏️ Edit</button>
                            <button className="text-red-600 hover:text-red-800 text-sm">🗑️ Delete</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'skills' && (
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Skills Management</h2>
                    <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl">
                      <span className="mr-2">➕</span>
                      Add New Skill
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">⚛️</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">React.js</h3>
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Frontend</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">95%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full" style={{width: '95%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">🟢</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Node.js</h3>
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Backend</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">88%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full" style={{width: '88%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">💾</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">MongoDB</h3>
                            <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Database</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-600">82%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full" style={{width: '82%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">🎨</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Tailwind CSS</h3>
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Frontend</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-yellow-600">92%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-3 rounded-full" style={{width: '92%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">🔧</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Git & GitHub</h3>
                            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">Tools</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-orange-600">90%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full" style={{width: '90%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-lg transition-shadow duration-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <span className="text-xl">🔥</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">JavaScript</h3>
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Frontend</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-red-600">94%</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full" style={{width: '94%'}}></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">✏️ Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">🗑️ Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;