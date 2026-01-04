import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [roadmap, setRoadmap] = useState(() => {
    const savedRoadmap = localStorage.getItem('roadmap');
    return savedRoadmap ? JSON.parse(savedRoadmap) : null;
  });

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  const [progress, setProgress] = useState(() => {
    const savedProgress = localStorage.getItem('progress');
    return savedProgress ? JSON.parse(savedProgress) : {
      completedTasks: 0,
      currentDay: 1,
      streak: 0,
      xp: 0,
      badges: [],
      completedDays: []
    };
  });

  // Persist user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Persist roadmap to localStorage
  useEffect(() => {
    if (roadmap) {
      localStorage.setItem('roadmap', JSON.stringify(roadmap));
    }
  }, [roadmap]);

  // Persist theme to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Persist progress to localStorage
  useEffect(() => {
    localStorage.setItem('progress', JSON.stringify(progress));
  }, [progress]);

  const updateUser = (userData) => {
    setUser(userData);
  };

  const updateRoadmap = (roadmapData) => {
    setRoadmap(roadmapData);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const completeTask = (taskId) => {
    setProgress(prev => ({
      ...prev,
      completedTasks: prev.completedTasks + 1,
      xp: prev.xp + 15
    }));
  };

  const markDayComplete = () => {
    const today = new Date().toDateString();
    const lastComplete = progress.completedDays[progress.completedDays.length - 1];
    const isConsecutive = lastComplete && 
      new Date(lastComplete).getTime() === new Date().getTime() - 86400000; // 24 hours ago

    setProgress(prev => ({
      ...prev,
      currentDay: prev.currentDay + 1,
      streak: isConsecutive ? prev.streak + 1 : 1,
      xp: prev.xp + 50,
      completedDays: [...prev.completedDays, today]
    }));
  };

  const resetProgress = () => {
    setProgress({
      completedTasks: 0,
      currentDay: 1,
      streak: 0,
      xp: 0,
      badges: [],
      completedDays: []
    });
  };

  const logout = () => {
    setUser(null);
    setRoadmap(null);
    setProgress({
      completedTasks: 0,
      currentDay: 1,
      streak: 0,
      xp: 0,
      badges: [],
      completedDays: []
    });
    localStorage.removeItem('user');
    localStorage.removeItem('roadmap');
    localStorage.removeItem('progress');
  };

  return (
    <UserContext.Provider
      value={{
        user,
        roadmap,
        theme,
        progress,
        updateUser,
        updateRoadmap,
        toggleTheme,
        completeTask,
        markDayComplete,
        resetProgress,
        logout
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
