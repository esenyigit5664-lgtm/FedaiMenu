import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PieChart, 
  Settings, 
  Key as KeyIcon, 
  Users, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  BarChart2
} from 'lucide-react';
import { motion } from 'framer-motion';

// Mock content components
const KeyManagement = () => (
  <div className="p-8 text-white">
    <h2 className="text-2xl font-bold mb-6">Key Management</h2>
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Active Keys</h3>
        <button className="px-4 py-2 bg-fedai-accent rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">Generate New Key</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="pb-3 pl-2">Key</th>
              <th className="pb-3">User</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Expires</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {[1, 2, 3].map((i) => (
              <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                <td className="py-4 pl-2 font-mono text-orange-400">FEDAI-{1000 + i}-X92</td>
                <td className="py-4">User_{i}</td>
                <td className="py-4"><span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">Active</span></td>
                <td className="py-4 text-gray-400">2026-12-31</td>
                <td className="py-4 text-right">
                  <button className="text-gray-400 hover:text-white mr-2">Edit</button>
                  <button className="text-red-500 hover:text-red-400">Revoke</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const DashboardHome = () => (
  <div className="p-8 text-white">
    <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <div className="text-gray-400 mb-2">Total Users</div>
        <div className="text-3xl font-bold">1,234</div>
      </div>
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <div className="text-gray-400 mb-2">Active Sessions</div>
        <div className="text-3xl font-bold text-green-400">856</div>
      </div>
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <div className="text-gray-400 mb-2">Revenue</div>
        <div className="text-3xl font-bold text-orange-400">$12,450</div>
      </div>
    </div>
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 h-64 flex items-center justify-center">
      <span className="text-gray-500">Analytics Chart Placeholder</span>
    </div>
  </div>
);

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'overview', icon: PieChart, label: 'Overview' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' },
    { type: 'divider' },
    { id: 'keys', icon: KeyIcon, label: 'Key Management' },
    { id: 'projects', icon: FolderOpen, label: 'Projects' },
    { id: 'users', icon: Users, label: 'Users' },
    { type: 'divider' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'keys': return <KeyManagement />;
      case 'dashboard': return <DashboardHome />;
      default: return <div className="p-8 text-white text-xl">Section {activeTab} is under construction.</div>;
    }
  };

  return (
    <div className="flex h-full bg-fedai-dark">
      {/* Sidebar */}
      <motion.div 
        animate={{ width: collapsed ? 80 : 250 }}
        className="h-full bg-fedai-sidebar border-r border-gray-800 flex flex-col transition-all duration-300 relative"
      >
        {/* Toggle Button */}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-8 bg-fedai-accent rounded-full p-1 text-white shadow-lg z-10 hover:bg-red-600 transition-colors"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Logo Area */}
        <div className="p-6 flex items-center space-x-3 overflow-hidden whitespace-nowrap">
          <div className="min-w-[32px] w-8 h-8 rounded-lg bg-gradient-to-br from-fedai-accent to-red-900 flex items-center justify-center">
            <span className="font-bold text-white text-lg">F</span>
          </div>
          {!collapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-white text-xl tracking-wide"
            >
              Fedai
            </motion.span>
          )}
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {menuItems.map((item, index) => {
            if (item.type === 'divider') {
              return <div key={index} className="my-4 border-t border-gray-700/50 mx-2" />;
            }
            
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-fedai-accent text-white shadow-lg shadow-red-900/20' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
                title={collapsed ? item.label : ''}
              >
                <div className="min-w-[24px]">
                    <Icon size={20} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'} />
                </div>
                {!collapsed && (
                  <span className="ml-3 text-sm font-medium whitespace-nowrap overflow-hidden">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-800">
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-3'}`}>
            <div className="w-10 h-10 rounded-full bg-gray-700 border-2 border-fedai-accent overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full" />
            </div>
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <div className="text-sm font-medium text-white truncate">Admin User</div>
                <div className="text-xs text-gray-500 truncate">admin@fedai.app</div>
              </div>
            )}
            {!collapsed && (
               <button className="text-gray-400 hover:text-white">
                   <LogOut size={16} />
               </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 h-full overflow-hidden flex flex-col bg-fedai-dark">
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-8 bg-fedai-dark/50 backdrop-blur-sm">
           <h2 className="text-white font-semibold capitalize">{activeTab.replace('-', ' ')}</h2>
           <div className="flex items-center space-x-4">
               {/* Header actions if needed */}
           </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
