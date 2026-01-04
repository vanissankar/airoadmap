import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { ProgressBar } from '../components/ProgressBar';
import { StreakBadge } from '../components/StreakBadge';
import { MotivationalQuote } from '../components/MotivationalQuote';
import { DailyTaskCard } from '../components/DailyTaskCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ChevronRight } from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, roadmap, progress, completeTask, markDayComplete } = useUser();
  const [completedToday, setCompletedToday] = useState(false);

  if (!user || !roadmap) {
    navigate('/onboarding');
    return null;
  }

  const weeklyData = [
    { day: 'Mon', tasks: 5, completed: 4 },
    { day: 'Tue', tasks: 5, completed: 5 },
    { day: 'Wed', tasks: 5, completed: 3 },
    { day: 'Thu', tasks: 5, completed: 5 },
    { day: 'Fri', tasks: 5, completed: 4 },
    { day: 'Sat', tasks: 3, completed: 3 },
    { day: 'Sun', tasks: 2, completed: 0 },
  ];

  const progressData = [
    { week: 'Week 1', progress: 15 },
    { week: 'Week 2', progress: 32 },
    { week: 'Week 3', progress: 48 },
    { week: 'Week 4', progress: 65 },
  ];

  const totalTasks = 120;
  const completedTasks = progress.completedTasks;

  const handleCompleteTask = () => {
    completeTask('task-1');
    setCompletedToday(true);
  };

  const handleMarkDayComplete = () => {
    markDayComplete();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Learning path: <span className="font-semibold text-blue-600">{user.careerName}</span>
            </p>
          </div>
          <button
            onClick={() => navigate('/roadmap')}
            className="mt-4 md:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Full Roadmap
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Total Progress</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{Math.round((completedTasks / totalTasks) * 100)}%</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{completedTasks}/{totalTasks} tasks</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">XP Points</p>
            <p className="text-3xl font-bold text-blue-600">{progress.xp}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Level {Math.floor(progress.xp / 100) + 1}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Current Streak</p>
            <p className="text-3xl font-bold text-orange-500">🔥 {progress.streak}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{progress.streak > 0 ? 'Keep it up!' : 'Start today'}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Learning Time</p>
            <p className="text-3xl font-bold text-green-600">{user.dailyTime}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Daily commitment</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Overall Progress</h2>
              <ProgressBar current={completedTasks} total={totalTasks} label="Roadmap Progress" />
            </div>

            {/* Weekly Chart */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Weekly Consistency</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Bar dataKey="completed" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Progress Trend */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Progress Trend</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Line type="monotone" dataKey="progress" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Streak */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Current Streak</p>
              <StreakBadge days={progress.streak} />
            </div>

            {/* Quote */}
            <MotivationalQuote />

            {/* Daily Challenge */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900 p-6 rounded-lg shadow border-l-4 border-green-500">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Today's Challenge 📚</h3>
              <div className="space-y-3 mb-4">
                <p className="text-sm text-gray-700 dark:text-gray-300">✅ Learn core concepts (20m)</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">⚡ Practice problems (10m)</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">📝 Take notes & review</p>
              </div>
              <button
                onClick={handleMarkDayComplete}
                disabled={completedToday}
                className={`w-full py-2 rounded-lg font-semibold transition-all ${
                  completedToday
                    ? 'bg-green-500 text-white cursor-default'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {completedToday ? '✓ Completed Today!' : 'Mark Today Complete'}
              </button>
            </div>

            {/* Upcoming Milestones */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Upcoming Milestones 🎯</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                  <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">Complete Week 1</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">2 days away</p>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
                  <p className="text-sm font-semibold text-purple-900 dark:text-purple-100">First Project</p>
                  <p className="text-xs text-purple-700 dark:text-purple-300">1 week away</p>
                </div>
                <div className="p-3 bg-pink-50 dark:bg-pink-900 rounded-lg">
                  <p className="text-sm font-semibold text-pink-900 dark:text-pink-100">30-Day Streak</p>
                  <p className="text-xs text-pink-700 dark:text-pink-300">25 days away</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
