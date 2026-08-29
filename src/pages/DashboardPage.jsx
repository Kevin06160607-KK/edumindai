
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  studentStats, weeklyPerformance, subjectPerformance, 
  knowledgeGaps, aiRecommendations, studyHeatmapData, achievementsList, aiInsightMessage 
} from '../data/mockStudentData';
import { 
  Sparkles, TrendingUp, Award, Clock, Target, 
  CheckCircle, ArrowRight, Zap, AlertTriangle, BookOpen, ChevronRight, Activity 
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Welcome Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Good afternoon, {user?.name || 'Karthik'} 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Here's your personalized learning overview for today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2.5 flex items-center gap-2.5 border border-white/10">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-200">Adaptive AI Engine: 99.8% Sync</span>
          </div>
        </div>
      </div>

      {/* AI Insight Hero Card */}
      <div className="glass-card p-6 sm:p-8 border-l-4 border-l-cyan-400 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shrink-0">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">AI Learning Insight</span>
              <p className="text-base sm:text-lg font-semibold text-white mt-1 max-w-3xl leading-relaxed">
                "{aiInsightMessage}"
              </p>
            </div>
          </div>
          <Link 
            to="/ai-tutor"
            className="px-5 py-3 rounded-xl font-bold bg-cyan-500 text-[#03050C] hover:bg-cyan-400 transition-colors shrink-0 flex items-center gap-2 text-xs uppercase tracking-wider justify-center shadow-lg shadow-cyan-500/20"
          >
            <span>View Recommendation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall Progress</span>
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white">{studentStats.overallProgress}%</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">+4.2% this week</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-2 mt-4 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full" style={{ width: `${studentStats.overallProgress}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Learning Streak</span>
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-cyan-400">{studentStats.streakDays} Days</span>
            <span className="text-xs font-semibold text-cyan-300">Active</span>
          </div>
          <p className="text-xs text-slate-400 mt-4">Personal best: 21 days</p>
        </div>

        <div className="glass-card p-6 border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Topics Mastered</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white">{studentStats.topicsMastered}</span>
            <span className="text-xs font-semibold text-slate-400">/ 50 total</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-2 mt-4 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: `${(studentStats.topicsMastered/50)*100}%` }} />
          </div>
        </div>

        <div className="glass-card p-6 border border-white/10 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Weekly Study Time</span>
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white">{studentStats.weeklyStudyHours}h</span>
            <span className="text-xs font-semibold text-emerald-400">Target: 15h</span>
          </div>
          <p className="text-xs text-slate-400 mt-4">Avg: 2.1h per day</p>
        </div>
      </div>

      {/* Main Grid: Charts & Subject Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Weekly Performance Analytics */}
        <div className="lg:col-span-8 glass-card p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-lg font-bold text-white">Weekly Learning Performance</h3>
                <p className="text-xs text-slate-400">Hours spent & accuracy across days</p>
              </div>
              <span className="text-xs font-mono bg-white/5 px-3 py-1 rounded-full border border-white/10 text-cyan-400">Live Telemetry</span>
            </div>

            {/* Custom SVG Bar Chart */}
            <div className="h-64 flex items-end justify-between gap-3 pt-8 px-4">
              {weeklyPerformance.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full flex items-end justify-center h-48 bg-white/[0.02] rounded-xl p-1 relative">
                    <div 
                      className="w-full rounded-lg bg-gradient-to-t from-cyan-500 to-indigo-600 transition-all duration-500 group-hover:from-cyan-400 group-hover:to-indigo-500 shadow-lg shadow-cyan-500/20"
                      style={{ height: `${(item.hours / 4.5) * 100}%` }}
                    />
                    <div className="absolute -top-8 bg-[#111827] border border-white/10 px-2 py-1 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                      {item.hours}h ({item.accuracy}% acc)
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subject Performance Breakdown */}
        <div className="lg:col-span-4 glass-card p-6 sm:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-white">Subject Performance</h3>
            <BookOpen className="w-4 h-4 text-cyan-400" />
          </div>

          <div className="space-y-6">
            {subjectPerformance.map((sub, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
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

      {/* Second Grid: Knowledge Gaps & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Knowledge Gaps (Needs Attention) */}
        <div className="lg:col-span-6 glass-card p-6 sm:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Knowledge Gaps (Needs Attention)</h3>
            </div>
            <span className="text-xs bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full font-semibold">4 Topics</span>
          </div>

          <div className="space-y-4">
            {knowledgeGaps.map((gap, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-amber-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{gap.topic}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 font-semibold">{gap.difficulty}</span>
                  </div>
                  <p className="text-xs text-cyan-400 font-medium mt-1">Recommended: {gap.action}</p>
                </div>
                <Link to="/ai-tutor" className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 border border-white/10 transition-colors text-center">
                  Review Now
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="lg:col-span-6 glass-card p-6 sm:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-white">AI Recommendations</h3>
            </div>
            <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2.5 py-1 rounded-full font-semibold">Personalized</span>
          </div>

          <div className="space-y-4">
            {aiRecommendations.map((rec) => (
              <div key={rec.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white">{rec.title}</h4>
                    <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">{rec.type}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{rec.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Grid: GitHub-Style Study Heatmap & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Study Streak Heatmap */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white">Learning Activity Heatmap</h3>
              <p className="text-xs text-slate-400">Daily engagement consistency over past 35 days</p>
            </div>
            <span className="text-xs font-semibold text-cyan-400">12 Day Streak</span>
          </div>

          <div className="grid grid-cols-7 gap-2 pt-2">
            {studyHeatmapData.map((item, i) => {
              const bgColors = ['bg-white/5', 'bg-cyan-950 border border-cyan-800', 'bg-cyan-700', 'bg-cyan-500', 'bg-cyan-300 shadow-sm shadow-cyan-400'];
              return (
                <div 
                  key={i} 
                  className={`h-9 rounded-lg ${bgColors[item.intensity]} transition-all duration-200 hover:scale-105 cursor-pointer flex items-center justify-center`}
                  title={`${item.date}: Intensity level ${item.intensity}`}
                >
                  <span className="text-[10px] font-mono text-slate-400 opacity-60">{item.day}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-end gap-2 mt-4 text-[10px] text-slate-400">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded bg-white/5" />
              <div className="w-3 h-3 rounded bg-cyan-950" />
              <div className="w-3 h-3 rounded bg-cyan-700" />
              <div className="w-3 h-3 rounded bg-cyan-500" />
              <div className="w-3 h-3 rounded bg-cyan-300" />
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Achievements & Badges */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 border border-white/10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-white">Unlocked Achievements</h3>
            <Award className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="space-y-4">
            {achievementsList.map((ach, i) => (
              <div key={i} className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">{ach.title}</h4>
                  <p className="text-xs text-slate-400">{ach.description}</p>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-full font-semibold">Unlocked</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}