import React from 'react';
import { Award, Zap, Target, CheckCircle, Sparkles } from 'lucide-react';
import { achievementsList } from '../data/mockStudentData';

export default function AchievementsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Award className="text-cyan-400 w-8 h-8" /> Achievements & Badges
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Milestones, streaks, and cognitive badges unlocked during your study journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsList.map((ach, i) => (
          <div key={i} className="glass-card p-6 border border-white/10 flex items-start gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              {ach.icon === 'Zap' && <Zap className="w-6 h-6" />}
              {ach.icon === 'Award' && <Award className="w-6 h-6" />}
              {ach.icon === 'Target' && <Target className="w-6 h-6" />}
              {ach.icon === 'CheckCircle' && <CheckCircle className="w-6 h-6" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-bold text-white">{ach.title}</h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full font-semibold">Unlocked</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{ach.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}