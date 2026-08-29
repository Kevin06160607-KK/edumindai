        import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, BookOpen, Calendar, Bot, BarChart3, 
  Map, Award, Settings, LogOut, Bell, Sparkles, Menu, X, User 
} from 'lucide-react';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Learning', path: '/learning', icon: BookOpen },
    { name: 'Study Plan', path: '/study-plan', icon: Calendar },
    { name: 'AI Tutor', path: '/ai-tutor', icon: Bot },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Knowledge Map', path: '/knowledge-map', icon: Map },
    { name: 'Achievements', path: '/achievements', icon: Award },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#050816] text-slate-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#070B14]/90 backdrop-blur-2xl border-r border-white/[0.06]
        transform transition-transform duration-300 ease-in-out flex flex-col
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Logo */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center glow-effect shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">EduMind<span className="text-cyan-400">AI</span></span>
              <span className="block text-[10px] text-cyan-400/80 tracking-widest uppercase font-semibold">Adaptive Engine</span>
            </div>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group
                ${isActive 
                  ? 'bg-gradient-to-r from-blue-600/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-lg shadow-cyan-500/10' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>{item.name}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Profile / Logout */}
        <div className="p-4 border-t border-white/[0.06] bg-[#03050C]/50">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-inner">
              {user?.name?.[0] || 'K'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{user?.name || 'Karthik'}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email || 'student@edumindai.com'}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 glass-nav flex items-center justify-between px-6 lg:px-10 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-slate-400 hover:text-white rounded-xl bg-white/[0.04] border border-white/[0.06]"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-sm font-medium text-slate-400">Welcome back to workspace</h2>
              <p className="text-xs text-cyan-400 font-semibold flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> AI Adaptive Engine Active
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications Dropdown Toggle */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 glass-card p-4 z-50 shadow-2xl border border-white/10 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                    <h3 className="text-sm font-bold text-white">AI Notifications</h3>
                    <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full font-semibold">2 New</span>
                  </div>
                  <div className="py-3 space-y-3">
                    <div className="p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer">
                      <p className="text-xs font-semibold text-white">Knowledge gap updated</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">New recommendations generated for Graph Algorithms.</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors cursor-pointer">
                      <p className="text-xs font-semibold text-white">Study streak milestone!</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">You've maintained a 12-day active streak.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick AI Assistant Trigger */}
            <NavLink 
              to="/ai-tutor"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-ai text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity"
            >
              <Bot className="w-4 h-4" />
              <span>Ask AI Tutor</span>
            </NavLink>

            {/* User Profile Avatar */}
            <div className="flex items-center gap-3 pl-3 border-l border-white/[0.08]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
                {user?.name?.[0] || 'K'}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}