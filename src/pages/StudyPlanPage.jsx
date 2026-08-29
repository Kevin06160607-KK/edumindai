import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export default function StudyPlanPage() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Revise Graph Algorithms (Dijkstra)", time: "10:00 AM - 11:30 AM", completed: true, subject: "DSA" },
    { id: 2, title: "Database Normalization Practice Sets", time: "02:00 PM - 03:30 PM", completed: false, subject: "DBMS" },
    { id: 3, title: "Operating Systems Process Synchronization", time: "04:30 PM - 06:00 PM", completed: false, subject: "OS" }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Calendar className="text-cyan-400 w-8 h-8" /> Smart Study Plan
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          AI-optimized daily timetable adjusted for your active exam schedules.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8 border border-white/10 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4" /> Today's Adaptive Schedule
          </div>
          <span className="text-xs text-slate-400">3 tasks scheduled</span>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                task.completed ? 'bg-emerald-500/5 border-emerald-500/25 text-slate-400 line-through' : 'bg-white/[0.02] border-white/10 text-white hover:border-cyan-500/30'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-lg border flex items-center justify-center ${task.completed ? 'bg-emerald-500 border-emerald-500 text-[#03050C]' : 'border-white/20'}`}>
                  {task.completed && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-sm font-bold">{task.title}</h4>
                  <p className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3" /> {task.time} • <span className="text-cyan-400 font-semibold">{task.subject}</span>
                  </p>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${task.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-cyan-500/20 text-cyan-300'}`}>
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}