export const studentStats = {
  overallProgress: 78,
  streakDays: 12,
  topicsMastered: 42,
  weeklyStudyHours: 14.5,
  learningScore: 924,
  accuracyRate: "89.4%"
};

export const weeklyPerformance = [
  { day: 'Mon', hours: 2.5, accuracy: 82 },
  { day: 'Tue', hours: 3.0, accuracy: 88 },
  { day: 'Wed', hours: 1.5, accuracy: 75 },
  { day: 'Thu', hours: 4.0, accuracy: 94 },
  { day: 'Fri', hours: 2.0, accuracy: 85 },
  { day: 'Sat', hours: 0.5, accuracy: 90 },
  { day: 'Sun', hours: 1.0, accuracy: 87 },
];

export const subjectPerformance = [
  { subject: "Data Structures & Algorithms", progress: 85, color: "from-blue-500 to-cyan-400" },
  { subject: "Database Management Systems", progress: 72, color: "from-indigo-500 to-purple-500" },
  { subject: "Operating Systems", progress: 68, color: "from-blue-600 to-indigo-500" },
  { subject: "Computer Networks", progress: 81, color: "from-cyan-500 to-blue-500" },
];

export const knowledgeGaps = [
  { topic: "Graph Algorithms", difficulty: "Advanced", progress: 45, action: "Solve 10 Practice Problems" },
  { topic: "Probability & Statistics", difficulty: "Intermediate", progress: 58, action: "Review Module 4 Notes" },
  { topic: "Process Synchronization", difficulty: "Advanced", progress: 50, action: "Watch AI Concept Breakdown" },
  { topic: "Database Normalization", difficulty: "Beginner", progress: 65, action: "Take 15-min Quick Quiz" },
];

export const aiRecommendations = [
  { id: 1, title: "Revise Process Synchronization", type: "Priority", description: "Your accuracy dropped by 12% on semaphore questions." },
  { id: 2, title: "Practice 10 Graph problems", type: "Skill Builder", description: "Bridge the gap in Shortest Path algorithms before next evaluation." },
  { id: 3, title: "Review DBMS Normalization", type: "Refresher", description: "Quick 10-minute recap recommended based on spaced repetition." },
  { id: 4, title: "Take 15-min Assessment", type: "Milestone", description: "Test your readiness for upcoming DSA assessments." }
];

export const studyHeatmapData = Array.from({ length: 35 }, (_, i) => ({
  day: i + 1,
  intensity: [0, 1, 2, 3, 4][Math.floor(Math.random() * 5)],
  date: `2026-05-${i + 1 < 10 ? '0' + (i + 1) : i + 1}`
}));

export const achievementsList = [
  { title: "7 Day Streak", description: "Consistent daily learning rhythm", icon: "Zap", unlocked: true },
  { title: "Fast Learner", description: "Completed 5 topics in 48 hours", icon: "Award", unlocked: true },
  { title: "Quiz Master", description: "Scored 95%+ in 10 consecutive quizzes", icon: "Target", unlocked: true },
  { title: "Problem Solver", description: "Resolved 50+ challenging algorithmic bugs", icon: "CheckCircle", unlocked: true }
];

export const aiInsightMessage = "You've improved your Data Structures performance by 18% this week. Your weakest area is Graph Algorithms. We recommend shifting focus to Dijkstra and Bellman-Ford implementations.";