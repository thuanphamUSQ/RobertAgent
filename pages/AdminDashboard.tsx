import React, { useState } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Settings, Users, LogOut, Plus, Edit, Trash, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

// Sub-components for admin tabs
const DashboardOverview = () => {
  const { tools, bookings } = useStore();
  const data = [
    { name: 'Mon', visits: 400, leads: 24 },
    { name: 'Tue', visits: 300, leads: 13 },
    { name: 'Wed', visits: 200, leads: 38 },
    { name: 'Thu', visits: 278, leads: 39 },
    { name: 'Fri', visits: 189, leads: 48 },
    { name: 'Sat', visits: 239, leads: 38 },
    { name: 'Sun', visits: 349, leads: 43 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-slate-400 text-sm font-medium">Total Tools Listed</h3>
          <p className="text-3xl font-bold text-white mt-2">{tools.length}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-slate-400 text-sm font-medium">Pending Bookings</h3>
          <p className="text-3xl font-bold text-white mt-2">{bookings.filter(b => b.status === 'pending').length}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-slate-400 text-sm font-medium">Total Revenue (Est)</h3>
          <p className="text-3xl font-bold text-white mt-2">$12,450</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-80">
          <h3 className="text-white font-semibold mb-4">Traffic Overview</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }}
                itemStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="visits" stroke="#0ea5e9" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-80">
          <h3 className="text-white font-semibold mb-4">Lead Conversion</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="leads" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const ContentManager = () => {
    const { tools, deleteTool, updateTool, addTool } = useStore();
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<any>({});
  
    const handleEdit = (tool: any) => {
      setIsEditing(tool.id);
      setEditForm(tool);
    };
  
    const handleSave = () => {
      if (isEditing === 'new') {
        addTool({ ...editForm, id: Math.random().toString(36).substr(2, 9), tags: editForm.tags ? editForm.tags.split(',') : [] });
      } else {
        updateTool(isEditing!, { ...editForm, tags: typeof editForm.tags === 'string' ? editForm.tags.split(',') : editForm.tags });
      }
      setIsEditing(null);
    };
  
    return (
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">AI Tools Directory</h2>
          <button 
            onClick={() => { setIsEditing('new'); setEditForm({ name: '', category: 'Automation', pricing: 'Free' }); }}
            className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Add Tool
          </button>
        </div>
  
        {isEditing ? (
          <div className="p-6 space-y-4">
            <h3 className="text-white font-bold">{isEditing === 'new' ? 'Add New Tool' : 'Edit Tool'}</h3>
            <div className="grid grid-cols-2 gap-4">
              <input 
                placeholder="Name" 
                className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white w-full"
                value={editForm.name} 
                onChange={e => setEditForm({...editForm, name: e.target.value})}
              />
              <select 
                className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white w-full"
                value={editForm.category}
                onChange={e => setEditForm({...editForm, category: e.target.value})}
              >
                <option>Automation</option>
                <option>Content Creation</option>
                <option>Development</option>
                <option>Marketing</option>
              </select>
            </div>
            <textarea 
               placeholder="Description"
               className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white w-full h-24"
               value={editForm.description}
               onChange={e => setEditForm({...editForm, description: e.target.value})}
            />
             <input 
                placeholder="Tags (comma separated)" 
                className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white w-full"
                value={Array.isArray(editForm.tags) ? editForm.tags.join(',') : editForm.tags} 
                onChange={e => setEditForm({...editForm, tags: e.target.value})}
              />
            <div className="flex gap-2 mt-4">
              <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
              <button onClick={() => setIsEditing(null)} className="bg-slate-700 text-white px-4 py-2 rounded">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-950 text-slate-200 uppercase font-medium">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {tools.map(tool => (
                  <tr key={tool.id} className="hover:bg-slate-800/50">
                    <td className="px-6 py-4 font-medium text-white">{tool.name}</td>
                    <td className="px-6 py-4">{tool.category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs ${tool.featured ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-700 text-slate-300'}`}>
                        {tool.featured ? 'Featured' : 'Standard'}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-3">
                      <button onClick={() => handleEdit(tool)} className="text-blue-400 hover:text-blue-300"><Edit className="h-4 w-4" /></button>
                      <button onClick={() => deleteTool(tool.id)} className="text-red-400 hover:text-red-300"><Trash className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

const SettingsManager = () => {
    const { config, updateConfig } = useStore();
    const [localConfig, setLocalConfig] = useState(config);

    const handleSave = () => {
        updateConfig(localConfig);
        alert('Settings saved!');
    };

    return (
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 max-w-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Global Site Settings</h2>
            
            <div className="space-y-6">
                <div>
                    <label className="block text-slate-400 mb-2 text-sm">Site Name</label>
                    <input 
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white"
                        value={localConfig.name}
                        onChange={e => setLocalConfig({...localConfig, name: e.target.value})}
                    />
                </div>

                <div>
                    <label className="block text-slate-400 mb-2 text-sm">Hero Headline</label>
                    <input 
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white"
                        value={localConfig.heroHeadline}
                        onChange={e => setLocalConfig({...localConfig, heroHeadline: e.target.value})}
                    />
                </div>
                 <div>
                    <label className="block text-slate-400 mb-2 text-sm">Hero Subheadline</label>
                    <textarea 
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white h-24"
                        value={localConfig.heroSubheadline}
                        onChange={e => setLocalConfig({...localConfig, heroSubheadline: e.target.value})}
                    />
                </div>

                <div className="pt-6 border-t border-slate-800">
                    <h3 className="text-white font-semibold mb-4">SEO Defaults</h3>
                     <div>
                        <label className="block text-slate-400 mb-2 text-sm">Meta Title</label>
                        <input 
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white"
                            value={localConfig.seo.metaTitle}
                            onChange={e => setLocalConfig({...localConfig, seo: { ...localConfig.seo, metaTitle: e.target.value}})}
                        />
                    </div>
                </div>

                <button 
                    onClick={handleSave}
                    className="bg-brand-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-500 w-full"
                >
                    Save Changes
                </button>
            </div>
        </div>
    )
}

const BookingManager = () => {
  const { bookings, updateBookingStatus } = useStore();
  
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-xl font-bold text-white">Booking Requests</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-950 text-slate-200 uppercase font-medium">
            <tr>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bookings.map(booking => (
              <tr key={booking.id} className="hover:bg-slate-800/50">
                <td className="px-6 py-4">
                    <div className="font-medium text-white">{booking.clientName}</div>
                    <div className="text-xs">{booking.email}</div>
                </td>
                <td className="px-6 py-4">{booking.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs capitalize ${
                    booking.status === 'confirmed' ? 'bg-green-500/20 text-green-500' : 
                    booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-red-500/20 text-red-500'
                  }`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {booking.status === 'pending' && (
                      <>
                        <button onClick={() => updateBookingStatus(booking.id, 'confirmed')} className="text-green-400 hover:text-green-300 font-medium">Approve</button>
                        <button onClick={() => updateBookingStatus(booking.id, 'cancelled')} className="text-red-400 hover:text-red-300 font-medium">Reject</button>
                      </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Main Admin Layout
export const AdminDashboard = () => {
  const { isAuthenticated, logout, login } = useStore();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'bookings' | 'settings'>('dashboard');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  if (!isAuthenticated) {
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if(login(password)) {
            // success
        } else {
            alert("Incorrect password. Try 'admin123'");
        }
    }
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 w-full max-w-md">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">Admin Access</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter password (admin123)" 
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-500">
              Login
            </button>
            <button type="button" onClick={() => navigate('/')} className="w-full text-slate-400 hover:text-white text-sm">
                Back to Site
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <span className="font-bold text-xl text-white">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard className="h-5 w-5" /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'content' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <FileText className="h-5 w-5" /> CMS Content
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'bookings' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Users className="h-5 w-5" /> Bookings
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <Settings className="h-5 w-5" /> Settings
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-4">
                <ExternalLink className="h-4 w-4"/> View Live Site
            </button>
          <button 
            onClick={() => logout()}
            className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-slate-800 rounded-lg transition-colors text-sm"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white capitalize">{activeTab}</h1>
                <p className="text-slate-400">Manage your agency and directory.</p>
            </div>

            {activeTab === 'dashboard' && <DashboardOverview />}
            {activeTab === 'content' && <ContentManager />}
            {activeTab === 'settings' && <SettingsManager />}
            {activeTab === 'bookings' && <BookingManager />}
        </div>
      </main>
    </div>
  );
};
