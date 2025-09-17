import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const SkillsManager = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'frontend',
    proficiency: 50,
    icon: '',
    color: '#3B82F6'
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await api.get('/skills');
      setSkills(response.data.data);
    } catch (error) {
      toast.error('Error fetching skills');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');

    try {
      if (editingSkill) {
        await api.put(`/skills/${editingSkill._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Skill updated successfully');
      } else {
        await api.post('/skills', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Skill created successfully');
      }
      
      fetchSkills();
      resetForm();
    } catch (error) {
      toast.error('Error saving skill');
    }
  };

  const deleteSkill = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await api.delete(`/skills/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSkills(skills.filter(s => s._id !== id));
      toast.success('Skill deleted successfully');
    } catch (error) {
      toast.error('Error deleting skill');
    }
  };

  const editSkill = (skill) => {
    setEditingSkill(skill);
    setFormData(skill);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'frontend',
      proficiency: 50,
      icon: '',
      color: '#3B82F6'
    });
    setEditingSkill(null);
    setShowForm(false);
  };

  const getCategoryColor = (category) => {
    const colors = {
      frontend: 'bg-blue-100 text-blue-800',
      backend: 'bg-green-100 text-green-800',
      database: 'bg-purple-100 text-purple-800',
      tools: 'bg-orange-100 text-orange-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.other;
  };

  if (loading) return <div className="p-6">Loading skills...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Skills Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add New Skill
        </button>
      </div>

      {showForm && (
        <div className="mb-6 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-medium mb-4">
            {editingSkill ? 'Edit Skill' : 'Add New Skill'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Skill Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="border rounded-md px-3 py-2"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="border rounded-md px-3 py-2"
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="database">Database</option>
                <option value="tools">Tools</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proficiency: {formData.proficiency}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.proficiency}
                  onChange={(e) => setFormData({...formData, proficiency: parseInt(e.target.value)})}
                  className="w-full"
                />
              </div>
              <input
                type="text"
                placeholder="Icon (emoji or class)"
                value={formData.icon}
                onChange={(e) => setFormData({...formData, icon: e.target.value})}
                className="border rounded-md px-3 py-2"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({...formData, color: e.target.value})}
                className="border rounded-md px-3 py-2 h-10 w-20"
              />
            </div>
            
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                {editingSkill ? 'Update' : 'Create'} Skill
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <div key={skill._id} className="bg-white border rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                {skill.icon && <span className="text-xl">{skill.icon}</span>}
                <h3 className="font-semibold">{skill.name}</h3>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(skill.category)}`}>
                {skill.category}
              </span>
            </div>
            
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Proficiency</span>
                <span>{skill.proficiency}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${skill.proficiency}%`,
                    backgroundColor: skill.color
                  }}
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => editSkill(skill)}
                className="text-blue-600 text-sm hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => deleteSkill(skill._id)}
                className="text-red-600 text-sm hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No skills found. Add your first skill to get started!
        </div>
      )}
    </div>
  );
};

export default SkillsManager;