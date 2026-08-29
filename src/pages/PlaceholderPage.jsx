import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, ArrowLeft, Sparkles } from 'lucide-react';

export default function PlaceholderPage({ title }) {
  const location = useLocation();
  const pageName = title || location.pathname.replace('/', '').replace('-', ' ').toUpperCase();

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <div className="glass-card p-8 sm:p-12 max-w-lg w-full border border-white/10 glow-effect relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400 shadow-xl shadow-cyan-500/20 animate-bounce">
          <Bot className="w-10 h-10" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" /> AI Workspace Module
        </div>

        <h2 className="text-2xl font-extrabold text-white mb-3 capitalize">{pageName}</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Your intelligent study companion and adaptive sub-system are getting ready. Fully integrated mock telemetry will be available in the upcoming SIH build.
        </p>

        <Link 
          to="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-gradient-ai text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity text-xs uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}