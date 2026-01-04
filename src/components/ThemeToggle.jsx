import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useUser } from '../context/UserContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useUser();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-yellow-500" />
      ) : (
        <Moon size={20} className="text-gray-700" />
      )}
    </button>
  );
};
