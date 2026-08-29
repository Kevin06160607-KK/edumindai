import React from 'react';
import { BarChart3 } from 'lucide-react';
import { studentStats, weeklyPerformance, subjectPerformance } from '../data/mockStudentData';

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <BarChart3 className="text-cyan-400 w-8 h-8" /> Performance Analytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Deep telemetry and cognitive progression metrics across all registered modules.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border border-white/10">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Learning Score</p>
          <p className="text-3xl font-black text-white mt-2">{studentStats.learningScore}</p>
          <span className="text-xs text-emerald-400 font-semibold mt-2 block">+48 pts this week</span>
        </div>
        <div className="glass-card p-6 border border-white/10">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Accuracy Rate</p>
          <p className="text-3xl font-black text-cyan-400 mt-2">{studentStats.accuracyRate}</p>
          <span className="text-xs text-cyan-300 font-semibold mt-2 block">Top 5% cohort ranking</span>
        </div>
        <div className="glass-card p-6 border border-white/10">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Study Hours</p>
          <p className="text-3xl font-black text-white mt-2">{studentStats.weeklyStudyHours * 3}h</p>
          <span className="text-xs text-purple-400 font-semibold mt-2 block">Consistent velocity</span>
        </div>
        <div className="glass-card p-6 border border-white/10">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Mastery Index</p>
          <p className="text-3xl font-black text-emerald-400 mt-2">A+</p>
          <span className="text-xs text-emerald-300 font-semibold mt-2 block">Exam Ready</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 glass-card p-6 sm:p-8 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-6">Weekly Accuracy Progression (%)</h3>
          <div className="h-64 flex items-end justify-between gap-4 pt-4 px-2">
            {weeklyPerformance.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full flex items-end justify-center h-48 bg-white/[0.02] rounded-xl p-1 relative">
                  <div 
                    className="w-full rounded-lg bg-gradient-to-t from-cyan-500 to-blue-600 transition-all duration-500 shadow-lg shadow-cyan-500/20"
                    style={{ height: `${item.accuracy}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-400">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-6 sm:p-8 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-6">Subject Proficiency</h3>
          <div className="space-y-6">
            {subjectPerformance.map((sub, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">{sub.subject}</span>
                  <span className="text-cyan-400">{sub.progress}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-2.5 p-0.5 border border-white/5">
                  <div className={`h-full rounded-full bg-gradient-to-r ${sub.color}`} style={{ width: `${sub.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}