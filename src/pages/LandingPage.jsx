import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Brain, ArrowRight, Zap, Target, BookOpen, 
  BarChart2, ShieldCheck, CheckCircle2, ChevronRight, Menu, X, Cpu, Activity 
} from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#03050C] text-slate-100 selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">EduMind<span className="text-cyan-400">AI</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
            <a href="#analytics" className="hover:text-cyan-400 transition-colors">Analytics</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/login" className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              Login
            </Link>
            <Link to="/register" className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-ai text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity">
              Get Started
            </Link>
          </div>

          <button className="md:hidden text-slate-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden glass-card p-6 m-4 border border-white/10 space-y-4">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300">Home</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300">Features</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300">How It Works</a>
            <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-300">Analytics</a>
            <div className="pt-4 border-t border-white/10 flex gap-4">
              <Link to="/login" className="flex-1 py-2.5 text-center rounded-xl bg-white/5 text-sm font-semibold">Login</Link>
              <Link to="/register" className="flex-1 py-2.5 text-center rounded-xl bg-gradient-ai text-sm font-semibold">Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-36 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-cyan-500/10 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> SIH 2026 AI Adaptive EdTech Platform
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Learn Smarter.<br />
              Grow Faster.<br />
              <span className="text-gradient">Powered by AI.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              EduMindAI transforms the way students learn by understanding their learning patterns, identifying knowledge gaps, and creating personalized learning paths.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-gradient-ai text-white shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#analytics" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold glass-card text-slate-200 hover:bg-white/10 transition-colors text-center">
                Explore Platform
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> No Credit Card Required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Real-time Analytics
              </div>
            </div>
          </div>

          {/* Futuristic AI Visualization */}
          <div className="lg:col-span-5 relative">
            <div className="glass-card p-6 relative z-10 border border-white/10 glow-effect animate-float">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 animate-spin" /> Neural Core Active
                </span>
              </div>

              {/* Floating AI Orb Animation */}
              <div className="py-8 flex flex-col items-center justify-center relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/40 relative animate-pulse-slow">
                  <div className="absolute inset-2 rounded-full border border-white/20 animate-spin" style={{ animationDuration: '12s' }} />
                  <Cpu className="w-12 h-12 text-white" />
                </div>
                <p className="text-sm font-bold text-white mt-4">EduMind Neural Engine v2.4</p>
                <p className="text-xs text-slate-400 mt-1">Analyzing 42 learning parameters in real-time</p>
              </div>

              {/* Floating Mini Analytics Card */}
              <div className="glass-card p-3 mt-4 flex items-center justify-between border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Adaptive Path Generated</p>
                    <p className="text-[10px] text-slate-400">Graph Algorithms priority boosted</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-cyan-400">94% match</span>
              </div>
            </div>

            {/* Decorative backdrop gradients */}
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Trust / Stats Section */}
      <section className="py-20 border-y border-white/[0.06] bg-[#050816]/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">10K+</h3>
            <p className="text-sm font-medium text-slate-400">Active Students</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">50K+</h3>
            <p className="text-sm font-medium text-slate-400">Learning Sessions</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl lg:text-5xl font-extrabold text-cyan-400 tracking-tight">95%</h3>
            <p className="text-sm font-medium text-slate-400">Personalization Accuracy</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">24/7</h3>
            <p className="text-sm font-medium text-slate-400">AI Assistance</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Next-Gen Capabilities</h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineered for Maximum Retention
          </h3>
          <p className="text-slate-400 text-lg">
            Built with modern cognitive frameworks and autonomous AI agents to guide your academic success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: Brain, title: "AI Personal Learning", desc: "Dynamically adjusts difficulty and pacing based on your cognitive load and memory retention curves." },
            { icon: Target, title: "Knowledge Gap Detection", desc: "Instantly flags vulnerable conceptual areas before examinations using predictive diagnostic models." },
            { icon: BookOpen, title: "Smart Study Plans", desc: "Generates tailored daily roadmaps optimized for your exact timeline and target mastery score." },
            { icon: Zap, title: "AI Doubt Assistant", desc: "Context-aware conversational tutor providing step-by-step breakdowns rather than direct answers." },
            { icon: BarChart2, title: "Performance Analytics", desc: "Comprehensive multidimensional visualization of your academic progress over time." },
            { icon: ShieldCheck, title: "Predictive Learning Insights", desc: "Machine learning insights estimating mastery levels and exam preparedness with high precision." },
          ].map((feature, i) => (
            <div key={i} className="glass-card p-8 group hover:-translate-y-1.5 transition-all duration-300 border border-white/[0.06] hover:border-cyan-500/30">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                <feature.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{feature.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-28 px-6 bg-[#050816]/70 border-y border-white/[0.06] relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Seamless Workflow</h2>
            <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              How EduMindAI Works
            </h3>
            <p className="text-slate-400 text-lg">
              Four simple steps to revolutionize your study habits and academic performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { step: "01", title: "Assess", desc: "Quick diagnostic assessment maps your foundational knowledge across subjects." },
              { step: "02", title: "Understand", desc: "AI engine analyzes learning velocity, retention speed, and weak topics." },
              { step: "03", title: "Personalize", desc: "Custom curriculum and daily adaptive milestones are automatically deployed." },
              { step: "04", title: "Improve", desc: "Master concepts faster with targeted problem sets and real-time AI guidance." },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 relative flex flex-col justify-between border border-white/[0.08] group">
                <div>
                  <span className="text-4xl font-black text-cyan-400/40 group-hover:text-cyan-400 transition-colors font-mono block mb-4">
                    {item.step}
                  </span>
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center text-xs font-semibold text-cyan-400">
                  <span>Step {item.step} of 04</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Preview Section */}
      <section id="analytics" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Real-Time Telemetry</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              An Analytics Suite Built for Top Performers
            </h3>
            <p className="text-slate-400 leading-relaxed">
              Track your learning score, subject mastery percentages, daily study hours, and knowledge gaps from a single unified command center.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" /> Granular subject breakdown metrics
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" /> Automated knowledge gap prioritization
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" /> GitHub-style consistency heatmaps
              </div>
            </div>
            <div className="pt-4">
              <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-white text-[#03050C] hover:bg-slate-200 transition-colors">
                <span>Explore Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 border border-white/10 glow-effect relative">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <h4 className="text-base font-bold text-white">Student Dashboard Preview</h4>
                  <p className="text-xs text-slate-400">Live simulation for Karthik</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">Score: 924</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                <div className="glass-card p-4 border border-white/5">
                  <p className="text-xs text-slate-400 font-medium">Overall Progress</p>
                  <p className="text-2xl font-black text-white mt-1">78%</p>
                </div>
                <div className="glass-card p-4 border border-white/5">
                  <p className="text-xs text-slate-400 font-medium">Study Streak</p>
                  <p className="text-2xl font-black text-cyan-400 mt-1">12 Days</p>
                </div>
                <div className="glass-card p-4 border border-white/5 col-span-2 sm:col-span-1">
                  <p className="text-xs text-slate-400 font-medium">Topics Mastered</p>
                  <p className="text-2xl font-black text-indigo-400 mt-1">42 / 50</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Subject Mastery</p>
                {[
                  { name: "Data Structures", val: 85, color: "bg-cyan-400" },
                  { name: "DBMS", val: 72, color: "bg-indigo-500" },
                  { name: "Operating Systems", val: 68, color: "bg-blue-600" },
                ].map((sub, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-slate-200">{sub.name}</span>
                      <span className="text-cyan-400">{sub.val}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div className={`h-full rounded-full ${sub.color}`} style={{ width: `${sub.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-28 px-6 text-center relative overflow-hidden bg-gradient-to-b from-[#03050C] to-[#0a0f24]">
        <div className="absolute inset-0 bg-cyan-500/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Your Learning Journey Starts Here.
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Join thousands of ambitious students mastering complex subjects effortlessly with EduMindAI.
          </p>
          <div className="pt-4">
            <Link to="/register" className="px-10 py-5 rounded-2xl font-extrabold bg-gradient-ai text-white shadow-2xl shadow-cyan-500/30 text-lg inline-flex items-center gap-3 hover:scale-105 transition-transform">
              <span>Start Learning with EduMindAI</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#03050C] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-ai flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">EduMind<span className="text-cyan-400">AI</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Intelligent personalized learning platform engineered for Smart India Hackathon.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#analytics" className="hover:text-white transition-colors">Analytics</a></li>
              <li><Link to="/ai-tutor" className="hover:text-white transition-colors">AI Tutor</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><span className="hover:text-white transition-colors cursor-pointer">About Us</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">SIH 2026 Submission</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">Stay Connected</h4>
            <p className="text-xs text-slate-400 mb-4">Subscribe to receive AI learning updates and announcements.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Enter your email" className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 flex-1" />
              <button className="bg-cyan-500 text-[#03050C] px-4 py-2 rounded-xl text-xs font-bold hover:bg-cyan-400 transition-colors">Join</button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 EduMindAI. All rights reserved. Built for Smart India Hackathon.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-300 cursor-pointer">Privacy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms</span>
            <span className="hover:text-slate-300 cursor-pointer">Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
}