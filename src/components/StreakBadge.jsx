import React from 'react';
import { getStreakBadge } from '../utils/roadmapGenerator';

export const StreakBadge = ({ days }) => {
  const badge = getStreakBadge(days);

  return (
    <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-lg text-white font-bold shadow-lg">
      <span className="text-2xl">{badge.icon}</span>
      <span>{badge.label}</span>
      <span className="text-sm font-semibold">{days} days</span>
    </div>
  );
};
