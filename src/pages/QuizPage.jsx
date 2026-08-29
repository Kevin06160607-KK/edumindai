import React, { useState, useEffect } from 'react';
import { Lightbulb, Timer, CheckCircle, XCircle, Award, ArrowRight } from 'lucide-react';

const mockQuestions = [
  {
    id: 1,
    question: "Which data structure is used best for Breadth-First Search (BFS) traversal?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue"
  },
  {
    id: 2.1,
    question: "What is the worst-case time complexity of QuickSort?",
    options: ["O(N log N)", "O(N)", "O(N^2)", "O(log N)"],
    answer: "O(N^2)"
  },
  {
    id: 3,
    question: "In DBMS, what ensures atomicity, consistency, isolation, and durability?",
    options: ["SQL", "ACID properties", "Normal Forms", "Foreign Keys"],
    answer: "ACID properties"
  }
];

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [score, setScore] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsSubmitted(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted]);

  const handleNext = () => {
    if (selectedOption === mockQuestions[currentQ].answer) {
      setScore(score + 1);
    }
    setSelectedOption('');
    if (currentQ + 1 < mockQuestions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Lightbulb className="text-cyan-400 w-8 h-8" /> Smart Quiz Engine
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Adaptive assessment testing core computer science competencies.
        </p>
      </div>

      {!isSubmitted ? (
        <div className="glass-card p-8 border border-white/10 relative">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Question {currentQ + 1} of {mockQuestions.length}
            </span>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/20">
              <Timer className="w-4 h-4 animate-pulse" /> {timeLeft}s remaining
            </div>
          </div>

          <h2 className="text-xl font-bold text-white mb-6 leading-relaxed">
            {mockQuestions[currentQ].question}
          </h2>

          <div className="space-y-3 mb-8">
            {mockQuestions[currentQ].options.map((option, i) => (
              <button
                key={i}
                onClick={() => setSelectedOption(option)}
                className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-between ${
                  selectedOption === option 
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10' 
                    : 'bg-white/[0.02] border-white/10 text-slate-300 hover:bg-white/[0.05]'
                }`}
              >
                <span>{option}</span>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedOption === option ? 'border-cyan-400 bg-cyan-400 text-[#03050C]' : 'border-white/20'}`}>
                  {selectedOption === option && <div className="w-2 h-2 rounded-full bg-[#03050C]" />}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className="px-8 py-3.5 rounded-xl font-bold bg-gradient-ai text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity disabled:opacity-40 flex items-center gap-2"
            >
              <span>{currentQ + 1 === mockQuestions.length ? 'Submit Quiz' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card p-10 border border-white/10 text-center space-y-6">
          <div className="w-20 h-20 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center mx-auto shadow-2xl">
            <Award className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Quiz Completed Successfully!</h2>
            <p className="text-slate-400 text-sm mt-1">Here is your automated AI performance breakdown</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto pt-4">
            <div className="glass-card p-4 border border-white/5">
              <p className="text-xs text-slate-400">Score</p>
              <p className="text-2xl font-black text-white mt-1">{score} / {mockQuestions.length}</p>
            </div>
            <div className="glass-card p-4 border border-white/5">
              <p className="text-xs text-slate-400">Accuracy</p>
              <p className="text-2xl font-black text-cyan-400 mt-1">{Math.round((score/mockQuestions.length)*100)}%</p>
            </div>
            <div className="glass-card p-4 border border-white/5">
              <p className="text-xs text-slate-400">Status</p>
              <p className="text-2xl font-black text-emerald-400 mt-1">Passed</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs text-left max-w-xl mx-auto">
            <p className="font-bold mb-1">AI Performance Analysis:</p>
            You have a solid understanding of fundamental data structures. Review algorithmic time complexities to reach expert proficiency.
          </div>

          <button
            onClick={() => { setIsSubmitted(false); setCurrentQ(0); setScore(0); setTimeLeft(60); }}
            className="px-8 py-3.5 rounded-xl font-bold bg-white/10 hover:bg-white/20 text-white transition-colors text-xs uppercase tracking-wider"
          >
            Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
}