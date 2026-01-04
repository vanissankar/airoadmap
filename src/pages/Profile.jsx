import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { ProgressBar } from '../components/ProgressBar';
import { Edit2, LogOut, Download } from 'lucide-react';

export const Profile = () => {
  const navigate = useNavigate();
  const { user, progress, logout, resetProgress } = useUser();

  if (!user) {
    navigate('/onboarding');
    return null;
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  const handleExportData = () => {
    const data = {
      user,
      progress,
      exportedAt: new Date().toISOString()
    };
    const jsonString = JSON.stringify(data, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(jsonString));
    element.setAttribute('download', `roadmap-progress-${user.name}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure? This will reset all your progress!')) {
      resetProgress();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Your Profile 👤</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage your learning journey</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">{user.careerName}</p>
            </div>
            <button
              onClick={() => navigate('/onboarding')}
              className="mt-4 md:mt-0 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Edit2 size={18} />
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Experience Level</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{user.level}</p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Daily Commitment</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.dailyTime}</p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Learning Style</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{user.learningStyle}</p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Total Duration</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.totalDuration}</p>
            </div>
          </div>

          {user.weakAreas && user.weakAreas.length > 0 && (
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-3">Areas to Focus</p>
              <div className="flex flex-wrap gap-2">
                {user.weakAreas.map((area, idx) => (
                  <span key={idx} className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full text-sm font-semibold">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Learning Progress 📚</h3>

            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Total Tasks Completed</p>
                <p className="text-4xl font-bold text-blue-600">{progress.completedTasks}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Current Day</p>
                <p className="text-4xl font-bold text-purple-600">{progress.currentDay}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Longest Streak</p>
                <p className="text-4xl font-bold text-orange-500">🔥 {progress.streak}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Total XP Points</p>
                <p className="text-4xl font-bold text-green-600">{progress.xp}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Level {Math.floor(progress.xp / 100) + 1}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Statistics 📊</h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Days Active</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{progress.completedDays.length}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Badges Earned</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{progress.badges.length}</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Average Tasks/Day</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {progress.completedDays.length > 0
                      ? (progress.completedTasks / progress.completedDays.length).toFixed(1)
                      : 0}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Member Since</p>
                <p className="text-lg text-gray-900 dark:text-white font-semibold">
                  {new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Actions</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleExportData}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download size={18} />
              Export Progress
            </button>

            <button
              onClick={handleResetProgress}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-yellow-600 text-white font-semibold rounded-lg hover:bg-yellow-700 transition-colors"
            >
              Reset Progress
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors ml-auto"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
