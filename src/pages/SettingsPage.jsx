import React, { useState } from 'react';
import { Settings, User, Bell, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || 'Karthik');
  const [email, setEmail] = useState(user?.email || 'student@edumindai.com');
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Settings className="text-cyan-400 w-8 h-8" /> Account Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your student profile, adaptive preferences, and notification telemetry.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold animate-in fade-in">
          Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="glass-card p-6 sm:p-8 border border-white/10 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-cyan-400" /> Profile Information
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#050816] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#050816] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8 border border-white/10 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-cyan-400" /> Preferences & Telemetry
          </h3>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white">AI Adaptive Notifications</h4>
              <p className="text-xs text-slate-400">Receive real-time alerts for knowledge gaps and daily milestones.</p>
            </div>
            <input 
              type="checkbox" 
              checked={notifications} 
              onChange={() => setNotifications(!notifications)}
              className="w-5 h-5 rounded bg-[#050816] border-white/20 text-cyan-500 focus:ring-0 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit"
            className="px-8 py-3.5 rounded-xl font-bold bg-gradient-ai text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity flex items-center gap-2 text-xs uppercase tracking-wider"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}