import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { DailyTaskCard } from '../components/DailyTaskCard';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export const Roadmap = () => {
  const { user, roadmap } = useUser();
  const [activeMonth, setActiveMonth] = useState(1);
  const [expandedDay, setExpandedDay] = useState(null);

  if (!roadmap) return null;

  const dailyTasksList = Object.entries(roadmap.dailyDetails).slice(0, 30);
  const monthlyGoal = roadmap.monthlyGoals[`Month ${Math.min(activeMonth, 4)}`];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Your Learning Roadmap 🗺️</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {user.careerName} • {roadmap.stats.totalDays} days • Level: {user.level}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Duration</p>
            <p className="text-3xl font-bold text-blue-600">{roadmap.stats.totalDays}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">days</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Est. Hours</p>
            <p className="text-3xl font-bold text-green-600">{roadmap.stats.estimatedHours}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">total learning time</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Weekly</p>
            <p className="text-3xl font-bold text-purple-600">{roadmap.stats.weeklyCommitment}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">per week</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold">Weeks</p>
            <p className="text-3xl font-bold text-orange-600">{roadmap.stats.totalWeeks}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">total weeks</p>
          </div>
        </div>

        {/* Monthly Goals */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-12">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Monthly Goals 🎯</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveMonth(Math.max(1, activeMonth - 1))}
                  disabled={activeMonth === 1}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-lg font-semibold">
                  Month {activeMonth}
                </span>
                <button
                  onClick={() => setActiveMonth(Math.min(4, activeMonth + 1))}
                  disabled={activeMonth === 4}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg disabled:opacity-50"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {monthlyGoal && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Goals</h3>
                  <ul className="space-y-2">
                    {monthlyGoal.goals.map((goal, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                        <span className="text-green-500 mt-0.5">✓</span>
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Projects</h3>
                  <ul className="space-y-2">
                    {monthlyGoal.projects.map((project, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                        <span className="text-blue-500 mt-0.5">🚀</span>
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                  <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-100">
                    📊 Milestone: {monthlyGoal.milestones}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Daily Tasks */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Daily Tasks (First 30 Days) 📅</h2>
          <div className="space-y-3">
            {dailyTasksList.map(([dayKey, dayData], idx) => (
              <DailyTaskCard
                key={idx}
                dayNumber={idx + 1}
                tasks={dayData.tasks}
                completed={expandedDay === idx}
                onToggle={() => setExpandedDay(expandedDay === idx ? null : idx)}
                onDelete={() => {}}
              />
            ))}
          </div>
        </div>

        {/* Adaptive Insights */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">📈 Adaptive Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm opacity-90 mb-2">Difficulty Level</p>
              <p className="text-xl font-bold capitalize">{roadmap.adaptiveInsights.difficultyLevel}</p>
              <p className="text-sm opacity-75 mt-1">Next: {roadmap.adaptiveInsights.nextDifficulty}</p>
            </div>

            <div>
              <p className="text-sm opacity-90 mb-2">Recommended Certifications</p>
              <ul className="space-y-1">
                {roadmap.adaptiveInsights.recommendedCertifications.slice(0, 2).map((cert, idx) => (
                  <li key={idx} className="text-sm">✓ {cert}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm opacity-90 mb-2">Portfolio Suggestions</p>
              <ul className="space-y-1">
                {roadmap.adaptiveInsights.portfolioSuggestions.slice(0, 2).map((item, idx) => (
                  <li key={idx} className="text-sm">✓ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
