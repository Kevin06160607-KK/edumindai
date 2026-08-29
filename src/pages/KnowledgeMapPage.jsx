import React from 'react';
import { Map, Sparkles, CheckCircle, Clock, Lock } from 'lucide-react';

const knowledgeNodes = [
  { category: "Data Structures", topics: [
    { name: "Arrays & Strings", status: "mastered" },
    { name: "Linked Lists", status: "mastered" },
    { name: "Trees & BST", status: "in-progress" },
    { name: "Graph Algorithms", status: "locked" }
  ]},
  { category: "Database Management", topics: [
    { name: "Relational Algebra", status: "mastered" },
    { name: "Normalization (1NF-3NF)", status: "in-progress" },
    { name: "Transactions & ACID", status: "locked" }
  ]},
  { category: "Operating Systems", topics: [
    { name: "CPU Scheduling", status: "mastered" },
    { name: "Process Synchronization", status: "in-progress" },
    { name: "Virtual Memory", status: "locked" }
  ]}
];

export default function KnowledgeMapPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Map className="text-cyan-400 w-8 h-8" /> Interactive Knowledge Map
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Visual network graph of your conceptual competencies and mastery statuses.
        </p>
      </div>

      <div className="space-y-6">
        {knowledgeNodes.map((section, idx) => (
          <div key={idx} className="glass-card p-6 sm:p-8 border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> {section.category}
              </h3>
              <span className="text-xs text-slate-400 font-mono">Module Status Grid</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {section.topics.map((topic, i) => (
                <div key={i} className={`p-4 rounded-xl border flex flex-col justify-between gap-4 ${
                  topic.status === 'mastered' ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-300' :
                  topic.status === 'in-progress' ? 'bg-cyan-500/5 border-cyan-500/30 text-cyan-300' :
                  'bg-white/[0.02] border-white/10 text-slate-500'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider">{topic.status}</span>
                    {topic.status === 'mastered' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                    {topic.status === 'in-progress' && <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />}
                    {topic.status === 'locked' && <Lock className="w-4 h-4 text-slate-600" />}
                  </div>
                  <h4 className="text-sm font-bold text-white">{topic.name}</h4>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}