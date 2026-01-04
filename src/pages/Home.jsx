import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { ArrowRight, Zap, Target, TrendingUp } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-6 px-6 py-2 bg-blue-100 dark:bg-blue-900 rounded-full">
            <p className="text-blue-600 dark:text-blue-300 font-semibold text-sm">
              ✨ Your AI-Powered Career Companion
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Learn Any Career,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Your Way
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            Get personalized learning roadmaps for 50+ careers. Learn at your pace, track progress, and build the future you want.
          </p>

          <button
            onClick={() => navigate(user ? '/dashboard' : '/onboarding')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            {user ? 'Go to Dashboard' : 'Start Your Journey'}
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <Target className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Personalized Paths</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Tailored roadmaps based on your experience level, learning style, and available time.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Track Progress</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Daily tasks, streak system, XP rewards, and comprehensive progress tracking.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <Zap className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Adaptive Learning</h3>
            <p className="text-gray-600 dark:text-gray-400">
              AI adjusts difficulty based on your performance to keep you challenged and motivated.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-12 text-white text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="text-lg opacity-90">Career Paths</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">365</p>
              <p className="text-lg opacity-90">Days Support</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-lg opacity-90">Free & Open</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
