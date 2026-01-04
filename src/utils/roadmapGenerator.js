import { MOTIVATIONAL_QUOTES, CERTIFICATIONS, SAMPLE_PROJECTS } from '../data/careers.js';

/**
 * AI Roadmap Generator - Generates personalized learning roadmaps
 * NOTE: This uses mock AI logic. For production, integrate OpenAI API here.
 */

const timeToMinutes = (timeStr) => {
  const map = { '10m': 10, '20m': 20, '30m': 30, '1h': 60, 'custom': 45 };
  return parseInt(timeStr) || map[timeStr] || 45;
};

const generateDailyTasks = (careerId, dailyMinutes, level) => {
  const baseTaskStructure = {
    10: ['Learn core concept (5m)', 'Quick review (5m)'],
    20: ['Learn concept (8m)', 'Practice (8m)', 'Review (4m)'],
    30: ['Concept (10m)', 'Practice (15m)', 'Revision (5m)'],
    60: ['Theory (20m)', 'Hands-on practice (30m)', 'Project work (10m)']
  };

  const adjustedMinutes = timeToMinutes(dailyMinutes);
  const closestKey = Object.keys(baseTaskStructure)
    .map(Number)
    .reduce((prev, curr) => Math.abs(curr - adjustedMinutes) < Math.abs(prev - adjustedMinutes) ? curr : prev);

  return baseTaskStructure[closestKey] || baseTaskStructure[30];
};

const generateWeeklyFocus = (week, totalWeeks, careerId) => {
  const focusAreas = {
    1: 'Fundamentals & Setup',
    2: 'Core Concepts',
    3: 'Intermediate Concepts',
    4: 'Practical Application',
    5: 'Advanced Topics',
    6: 'Projects & Real-world',
    7: 'Optimization & Best Practices',
    8: 'Specialization & Depth'
  };

  return focusAreas[week] || focusAreas[Math.min(week, 8)];
};

const generateMonthlyGoals = (month, totalMonths, careerId) => {
  const goals = {
    1: [
      'Complete foundational courses',
      'Set up development environment',
      'Understand core principles'
    ],
    2: [
      'Deep dive into main concepts',
      'Build first mini-project',
      'Master key tools'
    ],
    3: [
      'Build substantial project',
      'Contribute to open source',
      'Start portfolio'
    ],
    4: [
      'Advanced specialization',
      'Multiple projects completed',
      'Ready for first role'
    ]
  };

  return goals[Math.min(month, 4)] || goals[4];
};

export const generateRoadmap = (userPreferences) => {
  const {
    name,
    career,
    level,
    dailyTime,
    totalDuration,
    learningStyle,
    weakAreas = []
  } = userPreferences;

  const dailyMinutes = timeToMinutes(dailyTime);
  const durationMap = { '30days': 30, '3months': 90, '6months': 180, '1year': 365 };
  const totalDays = durationMap[totalDuration] || 90;
  const totalWeeks = Math.ceil(totalDays / 7);
  const totalMonths = Math.ceil(totalDays / 30);

  // Generate daily tasks for each day
  const dailyTasks = {};
  for (let day = 1; day <= Math.min(totalDays, 30); day++) {
    const baseTask = generateDailyTasks(career, dailyTime, level);
    dailyTasks[`Day ${day}`] = {
      tasks: baseTask.map((task, idx) => {
        const taskContent = {
          10: [
            'Learn JS Closures',
            'Practice 2 problems'
          ],
          20: [
            'Promises & Async',
            '5 coding challenges',
            'Key points summary'
          ],
          30: [
            'API Design Patterns',
            'Build mini API (15m)',
            'Test your API'
          ],
          60: [
            'Build API with Auth',
            'Database integration',
            'API security concepts',
            'Deploy to cloud'
          ]
        };
        return task;
      }),
      focus: 'Core Fundamentals'
    };
  }

  // Generate weekly breakdown
  const weeklyPlans = {};
  for (let week = 1; week <= Math.min(totalWeeks, 12); week++) {
    weeklyPlans[`Week ${week}`] = {
      focus: generateWeeklyFocus(week, totalWeeks, career),
      goals: [
        `Complete ${3 + Math.floor(week / 2)} lessons`,
        `Build mini project`,
        `Review and revise`
      ],
      milestones: week % 4 === 0 ? [`Checkpoint: Showcase your progress`] : []
    };
  }

  // Generate monthly goals
  const monthlyGoals = {};
  for (let month = 1; month <= Math.min(totalMonths, 12); month++) {
    monthlyGoals[`Month ${month}`] = {
      goals: generateMonthlyGoals(month, totalMonths, career),
      projects: SAMPLE_PROJECTS[career] || ['Build a practical project'],
      milestones: `Complete Month ${month} with ${80 + month * 5}% mastery`
    };
  }

  // Generate adaptive insights
  const adaptiveInsights = {
    difficultyLevel: level,
    dailyCommitment: dailyMinutes,
    learningPath: learningStyle,
    nextDifficulty: level === 'beginner' ? 'intermediate' : level === 'intermediate' ? 'advanced' : 'expert',
    recommendedCertifications: CERTIFICATIONS[career] || [],
    portfolioSuggestions: [
      `GitHub portfolio with 3+ projects`,
      `Personal website showcasing work`,
      `Case studies for major projects`,
      `Open source contributions`
    ]
  };

  const roadmap = {
    user: {
      name,
      career,
      level,
      startDate: new Date().toISOString(),
      totalDays,
      dailyMinutes,
      learningStyle
    },
    dailyTasks: Object.keys(dailyTasks).slice(0, 30),
    dailyDetails: dailyTasks,
    weeklyPlans,
    monthlyGoals,
    adaptiveInsights,
    stats: {
      totalDays,
      totalWeeks,
      totalMonths,
      estimatedHours: Math.round((dailyMinutes * totalDays) / 60),
      weeklyCommitment: `${dailyMinutes * 7} minutes`
    }
  };

  return roadmap;
};

/**
 * Regenerate roadmap based on user performance
 * If user is skipping days, reduce difficulty
 * If user is completing early, increase difficulty
 */
export const adaptRoadmap = (currentRoadmap, performanceData) => {
  const { completionRate, skippedDays } = performanceData;

  if (skippedDays > 3) {
    return {
      ...currentRoadmap,
      adaptiveInsights: {
        ...currentRoadmap.adaptiveInsights,
        message: '📉 We noticed some skipped days. Let\'s adjust the plan to be easier.',
        adjustment: 'Reduce daily commitment by 10 minutes'
      }
    };
  }

  if (completionRate > 90) {
    return {
      ...currentRoadmap,
      adaptiveInsights: {
        ...currentRoadmap.adaptiveInsights,
        message: '🚀 Great work! You\'re ahead of schedule.',
        adjustment: 'Increase difficulty and add advanced projects'
      }
    };
  }

  return currentRoadmap;
};

/**
 * Get motivational quote for daily encouragement
 */
export const getRandomQuote = () => {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
};

/**
 * Calculate progress and XP points
 */
export const calculateProgress = (completedTasks, totalTasks) => {
  return Math.round((completedTasks / totalTasks) * 100);
};

export const calculateXP = (completedTasks, difficulty = 'beginner') => {
  const baseXP = { beginner: 10, intermediate: 20, advanced: 30 };
  return completedTasks * (baseXP[difficulty] || 10);
};

/**
 * Generate streak badges
 */
export const getStreakBadge = (days) => {
  if (days >= 30) return { icon: '🔥', label: '30 Day Streak', color: 'red' };
  if (days >= 7) return { icon: '🔥', label: '7 Day Streak', color: 'orange' };
  if (days >= 3) return { icon: '🔥', label: '3 Day Streak', color: 'yellow' };
  return { icon: '⭐', label: 'Keep Going', color: 'gray' };
};
