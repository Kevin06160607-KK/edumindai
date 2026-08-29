import React from 'react';
import { Map, CheckCircle2, Clock, Lock, Sparkles, ArrowRight } from 'lucide-react';

const pathNodes = [
  { id: 1, title: "Data Structures Foundations", status: "completed", desc: "Arrays, Linked Lists, Stacks, and Queues mastery." },
  { id: 2, title: "Advanced Sorting & Searching", status: "completed", desc: "MergeSort, QuickSort, Binary Search variations." },
  { id: 3, title: "Graph Algorithms & Traversal", status: "in-progress", desc: "BFS, DFS, Dijkstra, and Bellman-Ford implementations." },
  { id: 4, title: "Dynamic Programming Core", status: "locked", desc: "Memoization, Tabulation, and optimization problems." },
  { id: 5, title: "System Design & Scalability", status: "locked", desc: "Load balancing, microservices, and database partitioning." }
];

export default function LearningPathPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Map className="text-cyan-400 w-8 h-8" /> Personalized Learning Path
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          AI-generated adaptive roadmap tailored to your target mastery milestones.
        </p>
      </div>

      <div className="glass-card p-8 border border-white/10 relative space-y-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {pathNodes.map((node, i) => (
          <div key={node.id} className="flex items-start gap-4 relative">
            {i !== pathNodes.length - 1 && (
              <div className={`absolute left-5 top-10 bottom-0 w-0.5 ${node.status === 'completed' ? 'bg-emerald-500/50' : 'bg-white/10'}`} />
            )}
            
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10 font-bold text-xs ${
              node.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
              node.status === 'in-progress' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 animate-pulse' :
              'bg-white/5 text-slate-500 border border-white/10'
            }`}>
              {node.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> :
               node.status === 'in-progress' ? <Clock className="w-5 h-5" /> :
               <Lock className="w-4 h-4" />}
            </div>

            <div className={`flex-1 p-5 rounded-2xl border transition-all ${
              node.status === 'in-progress' ? 'bg-cyan-500/5 border-cyan-500/30 shadow-lg shadow-cyan-500/5' : 'bg-white/[0.02] border-white/10'
            }`}>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-bold text-white">{node.title}</h3>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider ${
                  node.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' :
                  node.status === 'in-progress' ? 'bg-cyan-500/20 text-cyan-300' :
                  'bg-white/5 text-slate-400'
                }`}>
                  {node.status.replace('-', ' ')}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{node.desc}</p>
              
              {node.status === 'in-progress' && (
                <button className="px-4 py-2 rounded-xl bg-cyan-500 text-[#03050C] text-xs font-bold hover:bg-cyan-400 transition-colors flex items-center gap-1.5">
                  <span>Continue Module</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}