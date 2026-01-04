import React from 'react';
import { Link } from 'react-router-dom';
import { Home, BookOpen, BarChart3, Map, User, LogOut } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useUser } from '../context/UserContext';

export const Navbar = () => {
  const { user, logout } = useUser();

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">🚀</span>
          </div>
          <span className="font-bold text-xl text-gray-900 dark:text-white hidden sm:inline">
            AI Roadmap
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          {user && (
            <>
              <Link to="/" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors" title="Home">
                <Home size={20} className="text-gray-600 dark:text-gray-400" />
              </Link>
              <Link to="/dashboard" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors" title="Dashboard">
                <BarChart3 size={20} className="text-gray-600 dark:text-gray-400" />
              </Link>
              <Link to="/roadmap" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors" title="Roadmap">
                <Map size={20} className="text-gray-600 dark:text-gray-400" />
              </Link>
              <Link to="/profile" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors" title="Profile">
                <User size={20} className="text-gray-600 dark:text-gray-400" />
              </Link>
              <button
                onClick={logout}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};
